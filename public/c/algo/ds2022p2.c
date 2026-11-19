#include <limits.h>
#include <stdio.h>

/* Exercice 1 : remplissage « photomaton » d'une matrice b x b (b pair). */
#define B 8
void photomaton(int t[B][B]) {
    int m = B / 2, k = 1;
    for (int i = 0; i < m; i++) {
        for (int j = 0; j < m; j++) { /* ligne i : deux moitiés */
            t[i][j] = k;
            t[i][j + m] = k + 1;
            k += 2;
        }
        for (int j = 0; j < m; j++) { /* ligne i + m : deux moitiés */
            t[i + m][j] = k;
            t[i + m][j + m] = k + 1;
            k += 2;
        }
    }
}

/* Exercice 4 : fonction f sur une matrice d'adjacence orientée pondérée (sommets 1..N). */
#define NS 10
#define MAXINT INT_MAX
static int g[NS + 1][NS + 1];

int f_sans_marque(int e, int d) { /* version de l'énoncé : ne termine pas s'il y a un circuit sans d */
    if (e == d)
        return 0;
    if (g[e][d] > 0)
        return g[e][d];
    for (int j = 1; j <= NS; j++)
        if (g[e][j] > 0) {
            int res = f_sans_marque(j, d);
            if (res != MAXINT)
                return g[e][j] + res;
        }
    return MAXINT;
}

int f(int e, int d, int visite[]) { /* version rectifiée : on marque les sommets déjà explorés */
    if (e == d)
        return 0;
    if (g[e][d] > 0)
        return g[e][d];
    visite[e] = 1;
    for (int j = 1; j <= NS; j++)
        if (!visite[j] && g[e][j] > 0) {
            int res = f(j, d, visite);
            if (res != MAXINT)
                return g[e][j] + res;
        }
    return MAXINT;
}

int main(void) {
    int t[B][B];
    photomaton(t);
    for (int i = 0; i < B; i++) {
        for (int j = 0; j < B; j++)
            printf("%3d", t[i][j]);
        printf("\n");
    }

    /* Arcs reconstitués d'après les appels détaillés dans le corrigé (matrice partielle de l'énoncé). */
    int arcs[][3] = {{1, 2, 4}, {2, 3, 2}, {3, 5, 2}, {9, 2, 7}, {5, 10, 11}, {5, 7, 6}, {6, 4, 5}, {4, 8, 7}, {10, 7, 1}, {7, 3, 1}, {3, 6, 5}};
    for (int i = 0; i < 11; i++)
        g[arcs[i][0]][arcs[i][1]] = arcs[i][2];
    int cas[][2] = {{1, 5}, {9, 10}, {6, 1}, {10, 6}};
    for (int i = 0; i < 4; i++) {
        int visite[NS + 1] = {0};
        int r = f(cas[i][0], cas[i][1], visite);
        printf("f(G,%d,%d) = %s", cas[i][0], cas[i][1], r == MAXINT ? "MAXINT" : "");
        if (r != MAXINT)
            printf("%d", r);
        printf("\n");
    }
    (void)f_sans_marque; /* f_sans_marque(1, 8) bouclerait indéfiniment : 3 -> 5 -> 7 -> 3 est un circuit sans 8 */
    return 0;
}
