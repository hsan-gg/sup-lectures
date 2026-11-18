type Cell = [label: string, size: number, note?: string];

/** Champs d'un en-tête : une ligne = une rangée, largeur proportionnelle à la taille (bits ou octets). */
function Fields({ titre, rows, unit }: { titre: string; rows: Cell[][]; unit: string }) {
  return (
    <figure className="fields" aria-label={titre}>
      <figcaption>{titre}</figcaption>
      {rows.map((row, i) => (
        <div className="fields-row" key={i} style={{ gridTemplateColumns: row.map(([, s]) => `minmax(min-content, ${s}fr)`).join(" ") }}>
          {row.map(([label, size, note]) => (
            <div className="fields-cell" key={label}>
              <b>{label}</b>
              <small>{note ?? `${size} ${unit}`}</small>
            </div>
          ))}
        </div>
      ))}
    </figure>
  );
}

export function EthFrame() {
  return (
    <Fields
      titre="Trame Ethernet II (largeurs non proportionnelles)"
      unit="o"
      rows={[
        [
          ["Préambule + SFD", 8, "7 + 1 octets"],
          ["@ MAC dest.", 6],
          ["@ MAC source", 6],
          ["Type", 2],
          ["Données (+ bourrage)", 16, "46 à 1500 octets"],
          ["FCS", 4, "CRC, 4 octets"],
        ],
      ]}
    />
  );
}

export function Ipv4Header() {
  return (
    <Fields
      titre="En-tête IPv4 (une rangée = 32 bits)"
      unit="bits"
      rows={[
        [["Version", 4], ["IHL", 4], ["DSCP", 6], ["ECN", 2], ["Longueur totale", 16]],
        [["Identification", 16], ["Indic.", 3], ["Décalage du fragment", 13]],
        [["TTL", 8], ["Protocole", 8], ["Somme de contrôle de l'en-tête", 16]],
        [["Adresse IP source", 32]],
        [["Adresse IP destination", 32]],
        [["Options (facultatif) et remplissage", 32]],
      ]}
    />
  );
}

export function IcmpHeader() {
  return (
    <Fields
      titre="Message ICMP (transporté dans un paquet IP, protocole 1)"
      unit="bits"
      rows={[
        [["Type", 8], ["Code", 8], ["Somme de contrôle", 16]],
        [["Données complémentaires selon le type et le code (en-tête IP + 64 premiers bits du datagramme fautif pour les erreurs)", 32, ""]],
      ]}
    />
  );
}
