#include <stdio.h>
#include <string.h>

/* Exercice 1 : test de primalité (n > 1) ; aucun diviseur de n ne dépasse n/2 (hors n lui-même). */
int a_deviner(int n) {
    for (int i = 2; i <= n / 2; i++)
        if (n % i == 0)
            return 0;
    return 1;
}

/* Exercice 2 : comparaison alphabétique récursive de m1[i1..s1] et m2[i2..s2] (m1 < m2 strict). */
int ff(const char *m1, const char *m2, int i1, int s1, int i2, int s2) {
    if (s1 < i1) /* m1 est vide */
        return s2 >= i2; /* vrai si m2 n'est pas vide ("ALI" < "ALIA"), faux si les deux sont vides */
    if (s2 < i2) /* m2 vide et m1 non vide */
        return 0;
    if (m1[i1] < m2[i2])
        return 1;
    if (m1[i1] > m2[i2])
        return 0;
    return ff(m1, m2, i1 + 1, s1, i2 + 1, s2); /* caractères égaux : on poursuit */
}

int est_inf(const char *m1, const char *m2) {
    return ff(m1, m2, 0, (int)strlen(m1) - 1, 0, (int)strlen(m2) - 1);
}

/* Version du corrigé du Drive, recopiée telle quelle : elle ne renvoie jamais VRAI quand m1[i] < m2[i]. */
int ff_corrige_drive(const char *m1, const char *m2, int i1, int s1, int i2, int s2) {
    if (s1 < i1)
        return s2 >= i2;
    if (s2 < i2)
        return 0;
    if (m1[i1] < m2[i2])
        return ff_corrige_drive(m1, m2, i1 + 1, s1, i2 + 1, s2);
    return 0;
}

/* Exercice 3 : scinder un fichier de mots en deux selon mdat. */
void scinder(const char *fich, const char *mdat, const char *f1, const char *f2) {
    FILE *fd = fopen(fich, "r"), *g1 = fopen(f1, "w"), *g2 = fopen(f2, "w");
    char mot[32];
    if (fd == NULL || g1 == NULL || g2 == NULL) {
        printf("Erreur ouverture fichier\n");
        return;
    }
    while (fscanf(fd, "%31s", mot) == 1) {
        FILE *dest = est_inf(mot, mdat) ? g1 : g2;
        fprintf(dest, "%s ", mot);
    }
    fclose(fd);
    fclose(g1);
    fclose(g2);
}

int main(void) {
    printf("a_deviner(23) = %d, a_deviner(21) = %d\n", a_deviner(23), a_deviner(21));
    const char *paires[][2] = {{"BECHIR", "RAOUF"}, {"AHMED", "AMEUR"}, {"ALI", "ALIA"}, {"ALI", "ALI"}, {"RAOUF", "BECHIR"}};
    for (int i = 0; i < 5; i++) {
        const char *a = paires[i][0], *b = paires[i][1];
        printf("%-6s < %-6s : correct = %d, corrige du Drive = %d\n", a, b, est_inf(a, b),
               ff_corrige_drive(a, b, 0, (int)strlen(a) - 1, 0, (int)strlen(b) - 1));
    }
    FILE *f = fopen("/tmp/ds21_fich.dat", "w");
    fputs("ALI BECHIR RAOUF AHMED AMEUR", f);
    fclose(f);
    scinder("/tmp/ds21_fich.dat", "BECHIR", "/tmp/ds21_1.dat", "/tmp/ds21_2.dat");
    char buf[64];
    f = fopen("/tmp/ds21_1.dat", "r");
    fgets(buf, sizeof buf, f);
    printf("fich1 : %s\n", buf);
    fclose(f);
    f = fopen("/tmp/ds21_2.dat", "r");
    fgets(buf, sizeof buf, f);
    printf("fich2 : %s\n", buf);
    fclose(f);
    return 0;
}
