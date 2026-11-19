#include <stdio.h>
#include <stdlib.h>

/* Ex. 1 : permuter deux pointeurs (on modifie les pointeurs de l'appelant : pointeur sur pointeur). */
void permut_pointeurs(int **p1, int **p2) {
    int *tmp = *p1;
    *p1 = *p2;
    *p2 = tmp;
}

/* Ex. 1 : permuter les valeurs pointées (les pointeurs restent inchangés). */
void permut_var_dynamique(int *p1, int *p2) {
    int tmp = *p1;
    *p1 = *p2;
    *p2 = tmp;
}

/* Ex. 3 : longueur d'une chaîne avec un pointeur, sans variable numérique (différence de pointeurs). */
long longueur(const char *ch) {
    const char *p = ch;
    while (*p != '\0')
        p++;
    return p - ch;
}

/* Ex. 4 : occurrences des lettres (PCH parcourt la chaîne, PABC le tableau de 26 cases). */
void occurrences(const char *ch) {
    int abc[26] = {0};
    for (const char *pch = ch; *pch != '\0'; pch++) {
        if (*pch >= 'a' && *pch <= 'z')
            *(abc + (*pch - 'a')) += 1;
        else if (*pch >= 'A' && *pch <= 'Z')
            *(abc + (*pch - 'A')) += 1;
    }
    printf("La chaine \"%s\" contient :\n", ch);
    for (const int *pabc = abc; pabc < abc + 26; pabc++)
        if (*pabc > 0)
            printf("%d fois la lettre '%c'\n", *pabc, (char)('A' + (pabc - abc)));
}

/* Ex. 5 : éliminer toutes les occurrences de x en tassant (un pointeur de lecture, un d'écriture). */
int eliminer(int *a, int n, int x) {
    int *lecture = a, *ecriture = a;
    for (; lecture < a + n; lecture++)
        if (*lecture != x)
            *ecriture++ = *lecture;
    return (int)(ecriture - a);
}

int main(void) {
    /* Ex. 2 : trace de l'énoncé. */
    int a, b, c, *p1, *p2;
    a = 1; b = 2; c = 3;
    p1 = &a; p2 = &b;
    printf("1) *P1 = %d, *P2 = %d\n", *p1, *p2);
    p2 = &c;
    *p1 = *p2; /* a prend la valeur de c */
    printf("2) a = %d, *P2 = %d\n", a, *p2);
    *p2 = *p2 + 1; /* c = 4 */
    p1 = p2;       /* P1 et P2 pointent sur c */
    p2 = &b;
    *p2 = *p1 - 2 * *p2; /* b = 4 - 2*2 = 0 */
    *p2 = *p2 - 1;       /* b = -1 */
    printf("3) a = %d, b = %d, c = %d\n", a, b, c);

    int x = 1, y = 2, *px = &x, *py = &y;
    permut_pointeurs(&px, &py);
    printf("permut_pointeurs : *px = %d, *py = %d, x = %d, y = %d\n", *px, *py, x, y);
    permut_var_dynamique(&x, &y);
    printf("permut_var_dynamique : x = %d, y = %d\n", x, y);

    printf("longueur = %ld\n", longueur("pointeur"));
    occurrences("Jeanne");

    int t[] = {3, 1, 3, 4, 3, 5};
    int m = eliminer(t, 6, 3);
    for (int i = 0; i < m; i++)
        printf("%d ", t[i]);
    printf("\n");
    return 0;
}
