#include <stdio.h>
#include <stdlib.h>

#define N 7
enum { BLANC, GRIS, NOIR };

/* Graphe non orienté non valué : matrice d'adjacence (symétrique) . Sommets 0..6 = A..G. */
static int adj[N][N];
static void arete(int a, int b) { adj[a][b] = adj[b][a] = 1; }

/* Parcours en largeur : file, couleurs, et distance en nombre d'arêtes depuis le départ. */
void bfs(int s0, int dist[N]) {
    int couleur[N], file[N], tete = 0, queue = 0;
    for (int i = 0; i < N; i++) {
        couleur[i] = BLANC;
        dist[i] = -1;
    }
    couleur[s0] = GRIS;
    dist[s0] = 0;
    file[queue++] = s0;
    printf("BFS :");
    while (tete < queue) {
        int u = file[tete++]; /* le sommet gris le plus ancien */
        printf(" %c", 'A' + u);
        for (int v = 0; v < N; v++)
            if (adj[u][v] && couleur[v] == BLANC) {
                couleur[v] = GRIS;
                dist[v] = dist[u] + 1;
                file[queue++] = v;
            }
        couleur[u] = NOIR;
    }
    printf("\n");
}

/* Parcours en profondeur récursif (la pile est celle des appels), avec numérotation à la fermeture (noir). */
static void dfs_rec(int u, int couleur[N], int num[N], int *cpt) {
    couleur[u] = GRIS;
    printf(" %c", 'A' + u);
    for (int v = 0; v < N; v++)
        if (adj[u][v] && couleur[v] == BLANC)
            dfs_rec(v, couleur, num, cpt);
    couleur[u] = NOIR;
    num[u] = (*cpt)++;
}

/* Version itérative avec une pile explicite : même ordre de visite que la version récursive. */
void dfs_iter(int s0) {
    int couleur[N] = {0}, pile[N], sp = 0;
    couleur[s0] = GRIS;
    pile[sp++] = s0;
    printf("DFS iteratif :");
    printf(" %c", 'A' + s0);
    while (sp > 0) {
        int u = pile[sp - 1]; /* dernier sommet entré */
        int trouve = 0;
        for (int v = 0; v < N && !trouve; v++)
            if (adj[u][v] && couleur[v] == BLANC) {
                couleur[v] = GRIS;
                printf(" %c", 'A' + v);
                pile[sp++] = v;
                trouve = 1;
            }
        if (!trouve) {
            couleur[u] = NOIR;
            sp--;
        }
    }
    printf("\n");
}

int main(void) {
    arete(0, 1); arete(0, 2); arete(1, 3); arete(2, 3); arete(3, 4); arete(4, 5); /* G est isolé */
    int dist[N];
    bfs(0, dist);
    for (int i = 0; i < N; i++)
        printf("dist(A,%c) = %d\n", 'A' + i, dist[i]);

    int couleur[N] = {0}, num[N], cpt = 1;
    printf("DFS recursif :");
    dfs_rec(0, couleur, num, &cpt);
    printf("\nnumerotation a la fermeture :");
    for (int i = 0; i < N; i++)
        printf(" %c=%d", 'A' + i, couleur[i] == NOIR ? num[i] : 0);
    printf("\n");
    dfs_iter(0);
    int deg = 0, deg_g = 0, aretes = 0;
    for (int j = 0; j < N; j++) {
        deg += adj[3][j];
        deg_g += adj[6][j];
    }
    for (int i = 0; i < N; i++)
        for (int j = i + 1; j < N; j++)
            aretes += adj[i][j];
    printf("degre de D = %d, nombre d'aretes = %d, degre de G = %d (sommet isole)\n", deg, aretes, deg_g);
    return 0;
}
