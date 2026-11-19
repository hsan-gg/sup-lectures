#include <stdio.h>

/* Ex. 1, question 1 : inverses (produit = 1) ou opposés (somme = 0). */
int inverses_ou_opposes(int a, int b) { return a + b == 0 || a * b == 1; }

/* Question 2 : deux éléments consécutifs opposés ou inverses. */
int consecutifs(const int t[], int n) {
    for (int i = 0; i + 1 < n; i++)
        if (inverses_ou_opposes(t[i], t[i + 1]))
            return 1;
    return 0;
}

/* Question 3 : deux éléments d'indices différents opposés ou inverses. */
int existe_paire(const int t[], int n) {
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            if (inverses_ou_opposes(t[i], t[j]))
                return 1;
    return 0;
}

/* Question 4 : nombre de paires (i, j), i < j. */
int nb_paires(const int t[], int n) {
    int nb = 0;
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            nb += inverses_ou_opposes(t[i], t[j]);
    return nb;
}

/* Question 5 : moyenne récursive ; somme des n premiers éléments puis division. */
double somme_rec(const double t[], int n) { return n == 0 ? 0 : t[n - 1] + somme_rec(t, n - 1); }
double moyenne_rec(const double t[], int n) { return somme_rec(t, n) / n; }

/* Exercice 2 : statistiques de texte en un seul parcours. */
typedef struct {
    int minuscules, majuscules, mots, lignes;
} Stats;

Stats stats_texte(FILE *f) {
    Stats s = {0, 0, 0, 0};
    int c, dans_mot = 0;
    while ((c = fgetc(f)) != EOF) {
        if (c >= 'a' && c <= 'z')
            s.minuscules++;
        if (c >= 'A' && c <= 'Z')
            s.majuscules++;
        int lettre = (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z');
        if (lettre && !dans_mot)
            s.mots++; /* début d'un mot */
        dans_mot = lettre;
        if (c == '\n')
            s.lignes++;
    }
    return s;
}

int main(void) {
    int t[] = {4, 7, -4, 5, 1};
    printf("%d %d %d %d\n", inverses_ou_opposes(2, -2), inverses_ou_opposes(1, 1), consecutifs(t, 5), existe_paire(t, 5));
    printf("paires : %d\n", nb_paires(t, 5));
    double d[] = {2, 4, 6, 8};
    printf("moyenne = %g\n", moyenne_rec(d, 4));
    FILE *f = fopen("/tmp/ds17.txt", "w");
    fputs("Bonjour Le Monde.\nvoici, un test\n", f);
    fclose(f);
    f = fopen("/tmp/ds17.txt", "r");
    Stats s = stats_texte(f);
    fclose(f);
    printf("min=%d maj=%d mots=%d lignes=%d\n", s.minuscules, s.majuscules, s.mots, s.lignes);
    return 0;
}
