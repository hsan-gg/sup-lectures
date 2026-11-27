"""Signale ce qui a changé sur le Drive et régénère les PDF du site qui en dépendent.

Usage : python3 scripts/drive-updates.py            rapport (ne modifie rien)
        python3 scripts/drive-updates.py --apply    recopie les PDF modifiés dont la place sur le site est connue
        python3 scripts/drive-updates.py --ack      marque tout le reste comme vu (après placement à la main)

scripts/drive-sources.json : pour chaque fichier du Drive, son empreinte et les PDF du site qui en viennent
(champ "site", à compléter à la main pour un nouveau document).
"""
import importlib.util
import json
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
STATE = ROOT / "scripts/drive-sources.json"
REMOTE = "gdrive:supcom/semestre 1"
LOCAL = Path.home() / "Documents/supcom-drive/semestre 1"


def compare(state, remote):
    """Renvoie les chemins (nouveaux, modifiés, disparus)."""
    new = sorted(p for p in remote if p not in state)
    changed = sorted(p for p in remote if p in state and state[p]["md5"] != remote[p])
    gone = sorted(p for p in state if p not in remote)
    return new, changed, gone


def sources_of(state, target):
    """Tous les fichiers du Drive qui composent un PDF du site (un chapitre peut être en plusieurs parties)."""
    return sorted(p for p, entry in state.items() if target in entry["site"])


def listing():
    out = subprocess.run(["rclone", "lsjson", "-R", "--files-only", "--hash", REMOTE],
                         check=True, capture_output=True, text=True).stdout
    return {f["Path"]: f.get("Hashes", {}).get("md5", "") for f in json.loads(out)}


def regenerate(target, sources, support):
    """Reconstruit un PDF du site et corrige le nombre de pages dans les titres qui le citent."""
    out = ROOT / "public/pdf" / target
    before = support.pages_of(out) if out.exists() else None
    files = [LOCAL / s for s in sources]
    for source in sources:
        subprocess.run(["rclone", "copyto", f"{REMOTE}/{source}", str(LOCAL / source)], check=True)
    support.gs(files, out)
    if len(files) == 1 and files[0].stat().st_size < out.stat().st_size:
        shutil.copyfile(files[0], out)
    after = support.pages_of(out)
    if before and before != after:
        for page in ROOT.glob("app/**/page.mdx"):
            lines = page.read_text().split("\n")
            fixed = [line.replace(f"({before} pages", f"({after} pages") if f"/pdf/{target}" in line else line for line in lines]
            if fixed != lines:
                page.write_text("\n".join(fixed))
    extracts = list((ROOT / "public/pdf").glob(f"*/chapitres/*-{Path(target).stem}-p*.pdf"))
    if extracts:
        print(f"   à revoir : {len(extracts)} extrait(s) par chapitre de {target} (pages dans scripts/chapter-support.py)")
    print(f"   {target} : {before} -> {after} pages")


def main():
    state = json.loads(STATE.read_text())
    remote = listing()
    new, changed, gone = compare(state, remote)
    for title, paths in (("Nouveaux", new), ("Modifiés", changed), ("Disparus", gone)):
        for path in paths:
            used = ", ".join(state.get(path, {}).get("site", [])) or "pas encore placé sur le site"
            print(f"{title[:-1]:8} {path}  [{used}]")
    if not (new or changed or gone):
        print("Le site est à jour avec le Drive.")
    if "--apply" in sys.argv:
        spec = importlib.util.spec_from_file_location("support", ROOT / "scripts/chapter-support.py")
        support = importlib.util.module_from_spec(spec)
        sys.dont_write_bytecode = True
        spec.loader.exec_module(support)
        mapped = [p for p in changed if state[p]["site"]]
        for target in sorted({t for p in mapped for t in state[p]["site"]}):
            sources = sources_of(state, target)
            if any(s not in remote for s in sources):
                print(f"   ignoré : une source de {target} a disparu")
                continue
            regenerate(target, sources, support)
        for path in mapped:
            if all(s in remote for t in state[path]["site"] for s in sources_of(state, t)):
                state[path]["md5"] = remote[path]
    if "--ack" in sys.argv:
        state = {p: {"md5": md5, "site": state.get(p, {}).get("site", [])} for p, md5 in remote.items()}
    if {"--apply", "--ack"} & set(sys.argv):
        STATE.write_text(json.dumps(state, ensure_ascii=False, indent=1, sort_keys=True) + "\n")


def selftest():
    state = {"a": {"md5": "1", "site": ["x.pdf"]}, "b": {"md5": "2", "site": ["x.pdf"]}, "c": {"md5": "3", "site": []}}
    assert compare(state, {"a": "1", "b": "9", "d": "4"}) == (["d"], ["b"], ["c"])
    assert sources_of(state, "x.pdf") == ["a", "b"]
    print("OK")


if __name__ == "__main__":
    selftest() if "--selftest" in sys.argv else main()
