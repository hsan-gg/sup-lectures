#include <ctype.h>
#include <stdio.h>
#include <string.h>

/* 1) saisie récursive : l'appel précède la lecture (du premier au dernier). */
void saisie(int t[], int n, const int *flux, int *pos) {
    if (n >= 1) {
        saisie(t, n - 1, flux, pos);
        t[n - 1] = flux[(*pos)++];
    }
}

/* 2) affichage récursif ; mettre printf avant l'appel pour afficher à l'envers. */
void affiche(const int t[], int n) {
    if (n >= 1) {
        affiche(t, n - 1);
        printf("%d ", t[n - 1]);
    }
}

/* 3) réarrangement dans l'ordre inverse : on échange les extrémités puis l'intérieur. */
void inverser(int t[], int i, int j) {
    if (i < j) {
        int aux = t[i];
        t[i] = t[j];
        t[j] = aux;
        inverser(t, i + 1, j - 1);
    }
}

/* 4) nombre d'occurrences (version fonction). */
int nbocc(const int t[], int n, int x) {
    if (n == 0)
        return 0;
    return (t[n - 1] == x ? 1 : 0) + nbocc(t, n - 1, x);
}

/* 4) version « procédure » : le résultat revient par adresse. */
void nbocc_proc(const int t[], int n, int x, int *c) {
    if (n == 0) {
        *c = 0;
    } else {
        nbocc_proc(t, n - 1, x, c);
        if (t[n - 1] == x)
            (*c)++;
    }
}

/* 5) palindrome. */
int palindrome(const char *ch, int i, int j) {
    if (i >= j)
        return 1;
    return ch[i] == ch[j] && palindrome(ch, i + 1, j - 1);
}

/* 6) recherche dichotomique récursive (tableau trié). */
int dicho(const int t[], int g, int d, int x) {
    if (g > d)
        return 0;
    int m = (g + d) / 2;
    if (t[m] == x)
        return 1;
    return x < t[m] ? dicho(t, g, m - 1, x) : dicho(t, m + 1, d, x);
}

/* 7) regrouper les chiffres d'une chaîne dans un entier : "52Ab6" -> 526. */
int chiffres(const char *ch, int n) {
    if (n == 0)
        return 0;
    if (isdigit((unsigned char)ch[n - 1]))
        return chiffres(ch, n - 1) * 10 + (ch[n - 1] - '0');
    return chiffres(ch, n - 1);
}

/* 8) somme des n premiers carrés, n > 0. */
int somcar(int n) { return n == 1 ? 1 : n * n + somcar(n - 1); }

int main(void) {
    int t[5], pos = 0;
    int flux[] = {3, 1, 4, 1, 5};
    saisie(t, 5, flux, &pos);
    affiche(t, 5);
    printf("\n");
    inverser(t, 0, 4);
    affiche(t, 5);
    printf("\n");
    int c;
    nbocc_proc(t, 5, 1, &c);
    printf("nbocc(1) = %d %d\n", nbocc(t, 5, 1), c);
    printf("palindrome : %d %d\n", palindrome("radar", 0, 4), palindrome("radio", 0, 4));
    int s[] = {1, 3, 5, 7, 9, 11};
    printf("dicho : %d %d\n", dicho(s, 0, 5, 7), dicho(s, 0, 5, 8));
    printf("chiffres(\"52Ab6\") = %d\n", chiffres("52Ab6", (int)strlen("52Ab6")));
    printf("somcar(4) = %d\n", somcar(4));
    return 0;
}
