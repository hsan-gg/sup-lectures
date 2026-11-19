#include <ctype.h>
#include <stdio.h>
#include <string.h>

/* Exercice 1 : décodage d'un tableau en code creux. m[j] = (valeur, position) ; positions croissantes.
 * l (de taille au moins la dernière position) est rempli de zéros aux positions absentes. */
void mystere(int n, int m[][2], int l[]) {
    int i = 1, j = 0;
    while (j < n) {
        while (i < m[j][1])
            l[i++ - 1] = 0;
        l[i++ - 1] = m[j++][0];
    }
}

/* Exercice 2 : moyenne de chaque séquence de nombres séparée par un ou plusieurs zéros. */
void moyennes_sequences(FILE *f, FILE *g) {
    int x;
    while (fscanf(f, "%d", &x) == 1) {
        if (x == 0)
            continue; /* saut des zéros */
        double s = x;
        int nbr = 1;
        while (fscanf(f, "%d", &x) == 1 && x != 0) {
            s += x;
            nbr++;
        }
        fprintf(g, "%.2f ", s / nbr);
    }
}

/* Exercice 3 : mot alphanumérique, récursif (cas d'arrêt : chaîne vide ou caractère non alphanumérique). */
int est_an(const char *cc, int i_deb, int i_fin) {
    if (i_deb > i_fin)
        return 1;
    if (!isalnum((unsigned char)cc[i_deb - 1]))
        return 0;
    return est_an(cc, i_deb + 1, i_fin);
}

int main(void) {
    int m[][2] = {{1, 1}, {2, 2}, {5, 4}, {8, 5}, {7, 9}}, l[9];
    mystere(5, m, l);
    for (int i = 0; i < 9; i++)
        printf("%d ", l[i]);
    printf("\n");

    FILE *f = fopen("/tmp/ds20_f.txt", "w");
    fputs("0 0 1 4 3 7 0 0 0 6 -9 2 7 -6 0 -10 3 0 0", f);
    fclose(f);
    f = fopen("/tmp/ds20_f.txt", "r");
    moyennes_sequences(f, stdout);
    fclose(f);
    printf("\n");

    const char *ex[] = {"123VivaLalgerie", "A", "Six-Douze", "5_Wa_5mis"};
    for (int i = 0; i < 4; i++)
        printf("%s -> %s\n", ex[i], est_an(ex[i], 1, (int)strlen(ex[i])) ? "vrai" : "faux");
    return 0;
}
