#include <stdio.h>

/* Exercice 1 : factorielle avec « tant que » (n = 0 : la boucle ne tourne pas) ... */
long fact_tantque(int n) {
    long f = 1;
    int i = 1;
    while (i <= n) {
        f *= i;
        i++;
    }
    return f;
}

/* ... puis avec « répéter ... jusqu'à » (garde obligatoire : le corps s'exécute au moins une fois). */
long fact_repeter(int n) {
    long f = 1;
    if (n != 0) {
        int i = 0;
        do {
            i++;
            f *= i;
        } while (i != n);
    }
    return f;
}

/* Exercice 2 : tableau symétrique ? Version itérative, puis récursive. */
int verif(const int t[], int n) {
    int i = 1, j = n, v = 1;
    while (i <= n / 2 && v) {
        if (t[i - 1] != t[j - 1])
            v = 0;
        i++;
        j--;
    }
    return v;
}

int verif_rec(const int t[], int i, int j) {
    if (i >= j)
        return 1;
    if (t[i - 1] != t[j - 1])
        return 0;
    return verif_rec(t, i + 1, j - 1);
}

/* Exercice 3 : nombre d'occurrences du motif t1 (n1 éléments) dans t2 (n2 éléments). */
int nb_occ(const int t1[], int n1, const int t2[], int n2) {
    int nb = 0;
    for (int j = 0; j + n1 <= n2; j++) {
        int i = 0;
        while (i < n1 && t1[i] == t2[j + i])
            i++;
        if (i == n1)
            nb++;
    }
    return nb;
}

int main(void) {
    printf("%ld %ld | %ld %ld\n", fact_tantque(0), fact_repeter(0), fact_tantque(5), fact_repeter(5));
    int a[] = {5, 2, -1, 5, 1, 2, 5};
    int b[] = {4, 3, 27, -9, 7, 7, -9, 27, 3, 4};
    printf("verif : %d %d | rec : %d %d\n", verif(a, 7), verif(b, 10), verif_rec(a, 1, 7), verif_rec(b, 1, 10));
    int motif[] = {5, 4, 9}, texte[] = {1, 5, 4, 9, 3, 5, 4, 9, 7};
    printf("occurrences : %d\n", nb_occ(motif, 3, texte, 9));
    return 0;
}
