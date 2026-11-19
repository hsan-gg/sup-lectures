#include <stdio.h>

#define MAXN 20

/* Ex. 1 : recherche séquentielle. */
int recherche_sequentielle(const int t[], int n, int x) {
    int i = 0;
    while (i < n && t[i] != x)
        i++;
    return i < n;
}

/* Ex. 2 : tri par sélection, à bulles, par insertion. */
void tri_selection(int t[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int min = i;
        for (int j = i + 1; j < n; j++)
            if (t[j] < t[min])
                min = j;
        if (min != i) {
            int tmp = t[i];
            t[i] = t[min];
            t[min] = tmp;
        }
    }
}

void tri_bulles(int t[], int n) {
    int permute = 1;
    for (int fin = n - 1; fin > 0 && permute; fin--) {
        permute = 0; /* un passage sans permutation : le tableau est trié */
        for (int j = 0; j < fin; j++)
            if (t[j] > t[j + 1]) {
                int tmp = t[j];
                t[j] = t[j + 1];
                t[j + 1] = tmp;
                permute = 1;
            }
    }
}

void tri_insertion(int t[], int n) {
    for (int i = 1; i < n; i++) {
        int x = t[i], j = i - 1;
        while (j >= 0 && t[j] > x) {
            t[j + 1] = t[j]; /* décalage */
            j--;
        }
        t[j + 1] = x;
    }
}

/* Ex. 3 : tableau trié par ordre croissant ? */
int est_trie(const int t[], int n) {
    for (int i = 0; i + 1 < n; i++)
        if (t[i] > t[i + 1])
            return 0;
    return 1;
}

/* Ex. 4 : recherche dichotomique (tableau trié). */
int r_dichotomique(const int t[], int n, int x) {
    int g = 0, d = n - 1;
    while (g <= d) {
        int m = (g + d) / 2;
        if (t[m] == x)
            return 1;
        if (x < t[m])
            d = m - 1;
        else
            g = m + 1;
    }
    return 0;
}

/* Ex. 5 : les éléments de t1 apparaissent-ils dans le même ordre dans t2 (sous-suite) ? */
int sous_suite(const int t1[], int n1, const int t2[], int n2) {
    int i = 0;
    for (int j = 0; j < n2 && i < n1; j++)
        if (t1[i] == t2[j])
            i++;
    return i == n1;
}

/* Ex. 6 : fusion de deux tableaux triés. */
int fusion(const int t1[], int n1, const int t2[], int n2, int t3[]) {
    int i = 0, j = 0, k = 0;
    while (i < n1 && j < n2)
        t3[k++] = t1[i] <= t2[j] ? t1[i++] : t2[j++];
    while (i < n1)
        t3[k++] = t1[i++];
    while (j < n2)
        t3[k++] = t2[j++];
    return k;
}

/* Ex. 7 : matrice de Hilbert et matrice MaxMin de B = [A H]. */
void hilbert_maxmin(int n, double a[MAXN][MAXN], double maxmin[MAXN][2]) {
    double b[MAXN][2 * MAXN];
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) {
            b[i][j] = a[i][j];
            b[i][n + j] = 1.0 / ((i + 1) + (j + 1) - 1); /* H[i,j] = 1/(i+j-1), indices depuis 1 */
        }
    for (int i = 0; i < n; i++) {
        maxmin[i][0] = maxmin[i][1] = b[i][0];
        for (int j = 1; j < 2 * n; j++) {
            if (b[i][j] > maxmin[i][0])
                maxmin[i][0] = b[i][j];
            if (b[i][j] < maxmin[i][1])
                maxmin[i][1] = b[i][j];
        }
    }
}

/* Ex. 8 : colimaçon (spirale de l'extérieur vers le centre) pour une matrice m x n. */
void colimacon(int m, int n, int t[][7]) {
    int haut = 0, bas = m - 1, gauche = 0, droite = n - 1, k = 1;
    while (haut <= bas && gauche <= droite) {
        for (int j = gauche; j <= droite; j++)
            t[haut][j] = k++;
        haut++;
        for (int i = haut; i <= bas; i++)
            t[i][droite] = k++;
        droite--;
        if (haut <= bas) {
            for (int j = droite; j >= gauche; j--)
                t[bas][j] = k++;
            bas--;
        }
        if (gauche <= droite) {
            for (int i = bas; i >= haut; i--)
                t[i][gauche] = k++;
            gauche++;
        }
    }
}

/* Ex. 9 : carré magique (lignes, colonnes, diagonale et antidiagonale de même somme). */
int est_magique(int n, int t[][3]) {
    int ref = 0, d = 0, ad = 0;
    for (int j = 0; j < n; j++)
        ref += t[0][j];
    for (int i = 0; i < n; i++) {
        int l = 0, c = 0;
        for (int j = 0; j < n; j++) {
            l += t[i][j];
            c += t[j][i];
        }
        if (l != ref || c != ref)
            return 0;
        d += t[i][i];
        ad += t[i][n - 1 - i];
    }
    return d == ref && ad == ref;
}

static void aff(const int t[], int n) {
    for (int i = 0; i < n; i++)
        printf("%d ", t[i]);
    printf("\n");
}

int main(void) {
    int a[] = {5, 2, 1, 10, 5}, b[5], c[5];
    for (int i = 0; i < 5; i++)
        b[i] = c[i] = a[i];
    tri_selection(a, 5);
    tri_bulles(b, 5);
    tri_insertion(c, 5);
    aff(a, 5);
    aff(b, 5);
    aff(c, 5);
    printf("seq(10)=%d seq(7)=%d trie=%d %d dicho(10)=%d dicho(3)=%d\n", recherche_sequentielle(a, 5, 10),
           recherche_sequentielle(a, 5, 7), est_trie(a, 5), est_trie((int[]){3, 1}, 2), r_dichotomique(a, 5, 10),
           r_dichotomique(a, 5, 3));

    int t1[] = {5, 4, 9, 1, 67, 0}, t2[] = {0, 2, 5, 3, 4, 10, 9, 1, 6, 67, 0};
    int u1[] = {2, 3, 1, 5};
    printf("sous-suite : %s %s\n", sous_suite(t1, 6, t2, 11) ? "vrai" : "faux", sous_suite(u1, 4, t2, 11) ? "vrai" : "faux");

    int f1[] = {1, 4, 9}, f2[] = {2, 3, 10, 11}, f3[7];
    int k = fusion(f1, 3, f2, 4, f3);
    aff(f3, k);

    double am[MAXN][MAXN] = {{1, 2}, {3, 4}}, mm[MAXN][2];
    hilbert_maxmin(2, am, mm);
    printf("MaxMin : (%g, %g) (%g, %g)\n", mm[0][0], mm[0][1], mm[1][0], mm[1][1]);

    int sp[4][7];
    colimacon(4, 7, sp);
    for (int i = 0; i < 4; i++) {
        for (int j = 0; j < 7; j++)
            printf("%3d", sp[i][j]);
        printf("\n");
    }
    int mg[3][3] = {{8, 1, 6}, {3, 5, 7}, {4, 9, 2}}, nm[3][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
    printf("magique : %d %d\n", est_magique(3, mg), est_magique(3, nm));
    return 0;
}
