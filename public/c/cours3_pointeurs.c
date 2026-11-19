#include <stdio.h>
#include <stdlib.h>

void echanger(int *a, int *b) {
    int tmp = *a;
    *a = *b;
    *b = tmp;
}

int main(void) {
    int x = 3, y = 8;
    int *p = &x;

    printf("*p = %d\n", *p); /* 3 : valeur pointee */
    *p = 5;                  /* modifie x a travers p */
    echanger(&x, &y);
    printf("x = %d, y = %d\n", x, y); /* x = 8, y = 5 */

    int t[4] = {10, 20, 30, 40};
    int *q = t; /* le nom du tableau est l'adresse de sa premiere case */
    printf("t[2] = %d = *(q+2) = %d\n", t[2], *(q + 2));

    /* tableau dynamique : malloc, realloc, free */
    int n = 3;
    int *d = malloc((size_t)n * sizeof *d);
    if (d == NULL)
        return 1;
    for (int i = 0; i < n; i++)
        d[i] = i * i;
    int *plus = realloc(d, 5 * sizeof *d);
    if (plus == NULL) { /* l'ancien bloc reste valide */
        free(d);
        return 1;
    }
    d = plus;
    d[3] = 9;
    d[4] = 16;
    for (int i = 0; i < 5; i++)
        printf("%d ", d[i]);
    printf("\n");
    free(d);
    d = NULL; /* evite un free double ou un usage apres liberation */
    return 0;
}
