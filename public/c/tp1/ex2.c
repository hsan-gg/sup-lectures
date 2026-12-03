#include <stdio.h>

#define MAX 100

static void remplir(int t[], int n)
{
    for (int i = 0; i < n; i++) {
        printf("t[%d] = ", i);
        if (scanf("%d", &t[i]) != 1)
            t[i] = 0;
    }
}

/* Renvoie le nombre d'occurrences de v ; *premier reçoit l'indice de la première (-1 si absente). */
static int occurrences(const int t[], int n, int v, int *premier)
{
    int nb = 0;

    *premier = -1;
    for (int i = 0; i < n; i++)
        if (t[i] == v) {
            if (nb == 0)
                *premier = i;
            nb++;
        }
    return nb;
}

int main(void)
{
    int t[MAX], n, v, premier, nb;

    printf("Taille du tableau (1 à %d) : ", MAX);
    if (scanf("%d", &n) != 1 || n < 1 || n > MAX) {
        printf("Taille invalide.\n");
        return 1;
    }
    remplir(t, n);
    printf("Valeur cherchée : ");
    if (scanf("%d", &v) != 1)
        return 1;
    nb = occurrences(t, n, v, &premier);
    if (nb == 0)
        printf("%d n'apparaît pas dans le tableau.\n", v);
    else
        printf("%d apparaît %d fois, première fois à l'indice %d.\n", v, nb, premier);
    return 0;
}
