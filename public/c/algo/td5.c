#include <ctype.h>
#include <stdio.h>
#include <string.h>

/* ---------- Exercice 1 : votes du conseil (fichier typé + fichier texte) ---------- */
typedef struct {
    char cin[9];  /* 8 chiffres + '\0' */
    char nom[16]; /* 15 caractères au maximum */
    char avis;    /* F/f, D/d ou N/n */
} Vote;

/* Retourne 0 si tout s'est bien passé, -1 sinon. */
int depouiller(const char *dat, const char *txt) {
    FILE *f = fopen(dat, "rb");
    Vote v;
    int fav = 0, def = 0, neu = 0;
    if (f == NULL)
        return -1;
    while (fread(&v, sizeof v, 1, f) == 1) {
        switch (toupper((unsigned char)v.avis)) {
        case 'F': fav++; break;
        case 'D': def++; break;
        case 'N': neu++; break;
        }
    }
    fclose(f);
    int n = fav + def + neu;
    const char *decision = 100.0 * neu / n > 50 ? "Reportee" : fav > def ? "Acceptee" : "Refusee";
    FILE *g = fopen(txt, "w");
    if (g == NULL)
        return -1;
    fprintf(g, "** Le resultat de vote **\nFavorable : %d\nDefavorable : %d\nNeutre : %d\n%s\n", fav, def, neu, decision);
    fclose(g);
    return 0;
}

/* ---------- Exercice 2 : résultat d'un concours ---------- */
typedef struct {
    char nom[21], prenom[21];
    int decision; /* 1 admis, 2 ajourné, 3 refusé */
} Candidat;

int traiter_concours(const char *fch, const char *ajour) {
    FILE *f = fopen(fch, "rb"), *g = fopen(ajour, "w");
    Candidat c;
    int refuses = 0;
    if (f == NULL || g == NULL)
        return -1;
    while (fread(&c, sizeof c, 1, f) == 1) {
        if (c.decision == 1)
            printf("admis : %s %s\n", c.nom, c.prenom);
        else if (c.decision == 2)
            fprintf(g, "%s %s\n", c.nom, c.prenom);
        else
            refuses++;
    }
    fclose(f);
    fclose(g);
    return refuses;
}

/* ---------- Exercice 3 : salariés (retraite, modification, ajout, suppression) ---------- */
typedef struct {
    char matricule[9];
    char nom[16], prenom[16];
    int age, anciennete;
} Salarie;

int est_retraite(const Salarie *s) { return s->age >= 60 || (s->age >= 55 && s->anciennete >= 30); }

int afficher_retraites(const char *chemin) {
    FILE *f = fopen(chemin, "rb");
    Salarie s;
    int nb = 0;
    if (f == NULL)
        return -1;
    while (fread(&s, sizeof s, 1, f) == 1)
        if (est_retraite(&s)) {
            printf("retraite : %s\n", s.matricule);
            nb++;
        }
    fclose(f);
    return nb;
}

/* Modification en place : on lit, on se repositionne sur le même bloc, on écrit. */
int modifier(const char *chemin, const char *nom, const char *prenom, int age, int anciennete) {
    FILE *f = fopen(chemin, "rb+");
    Salarie s;
    long pos = 0;
    if (f == NULL)
        return -1;
    while (fread(&s, sizeof s, 1, f) == 1) {
        if (strcmp(s.nom, nom) == 0 && strcmp(s.prenom, prenom) == 0) {
            s.age = age;
            s.anciennete = anciennete;
            fseek(f, pos * (long)sizeof s, SEEK_SET); /* sans ce retour, on écraserait le bloc suivant */
            fwrite(&s, sizeof s, 1, f);
            fclose(f);
            return 1;
        }
        pos++;
    }
    fclose(f);
    return 0;
}

/* Ajout à la position p (0 = en tête) : recopie via un fichier intermédiaire. */
int ajouter(const char *chemin, const char *inter, int p, const Salarie *nouveau) {
    FILE *f = fopen(chemin, "rb"), *t = fopen(inter, "wb");
    Salarie s;
    int i = 0;
    if (f == NULL || t == NULL)
        return -1;
    while (fread(&s, sizeof s, 1, f) == 1) {
        if (i++ == p)
            fwrite(nouveau, sizeof *nouveau, 1, t);
        fwrite(&s, sizeof s, 1, t);
    }
    if (p >= i)
        fwrite(nouveau, sizeof *nouveau, 1, t);
    fclose(f);
    fclose(t);
    return rename(inter, chemin);
}

int supprimer(const char *chemin, const char *inter, int p) {
    FILE *f = fopen(chemin, "rb"), *t = fopen(inter, "wb");
    Salarie s;
    int i = 0;
    if (f == NULL || t == NULL)
        return -1;
    while (fread(&s, sizeof s, 1, f) == 1)
        if (i++ != p)
            fwrite(&s, sizeof s, 1, t);
    fclose(f);
    fclose(t);
    return rename(inter, chemin);
}

static int taille(const char *chemin) {
    FILE *f = fopen(chemin, "rb");
    fseek(f, 0, SEEK_END);
    int n = (int)(ftell(f) / (long)sizeof(Salarie));
    fclose(f);
    return n;
}

int main(void) {
    Vote votes[4] = {{"12345678", "Ali", 'F'}, {"23456789", "Sana", 'f'}, {"34567890", "Omar", 'D'}, {"45678901", "Leila", 'n'}};
    FILE *f = fopen("/tmp/td5_vote.dat", "wb");
    fwrite(votes, sizeof(Vote), 4, f);
    fclose(f);
    depouiller("/tmp/td5_vote.dat", "/tmp/td5_resultat.txt");
    f = fopen("/tmp/td5_resultat.txt", "r");
    char ligne[80];
    while (fgets(ligne, sizeof ligne, f))
        fputs(ligne, stdout);
    fclose(f);

    Candidat cand[4] = {{"Ben Salah", "Ali", 1}, {"Trabelsi", "Sana", 2}, {"Gharbi", "Omar", 3}, {"Mejri", "Nour", 2}};
    f = fopen("/tmp/td5_resultat.FCH", "wb");
    fwrite(cand, sizeof(Candidat), 4, f);
    fclose(f);
    printf("refuses : %d\n", traiter_concours("/tmp/td5_resultat.FCH", "/tmp/td5_ajour.TXT"));

    Salarie sal[3] = {{"11111111", "Ben", "Ali", 61, 35}, {"22222222", "Gharbi", "Sana", 55, 30}, {"33333333", "Mejri", "Omar", 40, 10}};
    f = fopen("/tmp/td5_salaries.dat", "wb");
    fwrite(sal, sizeof(Salarie), 3, f);
    fclose(f);
    printf("nb retraites : %d\n", afficher_retraites("/tmp/td5_salaries.dat"));
    modifier("/tmp/td5_salaries.dat", "Mejri", "Omar", 60, 38);
    printf("apres modification : %d retraites\n", afficher_retraites("/tmp/td5_salaries.dat"));
    Salarie nouveau = {"44444444", "Nouveau", "Sami", 30, 3};
    ajouter("/tmp/td5_salaries.dat", "/tmp/td5_inter.dat", 1, &nouveau);
    supprimer("/tmp/td5_salaries.dat", "/tmp/td5_inter.dat", 0);
    printf("taille finale : %d salaries\n", taille("/tmp/td5_salaries.dat"));
    return 0;
}
