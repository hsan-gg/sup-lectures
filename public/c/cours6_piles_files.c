/* Piles et files : applications 1 a 6 du cours */
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Application 3 : pile generique (elements de taille quelconque) */
typedef struct {
    int nb;
    int capacite;
    size_t taille;
    unsigned char *tab;
} Pile;

int pileInit(Pile *p, int capacite, size_t taille) {
    p->nb = 0;
    p->capacite = capacite;
    p->taille = taille;
    p->tab = malloc((size_t)capacite * taille);
    return p->tab == NULL;
}

int empiler(Pile *p, const void *x) {
    if (p->nb >= p->capacite)
        return 1;
    memcpy(p->tab + (size_t)p->nb * p->taille, x, p->taille);
    p->nb++;
    return 0;
}

int depiler(Pile *p, void *x) {
    if (p->nb == 0)
        return 1;
    p->nb--;
    memcpy(x, p->tab + (size_t)p->nb * p->taille, p->taille);
    return 0;
}

/* Application 1 : inverser un tableau d'entiers avec une pile */
int inverser(int *t, int n) {
    Pile p;
    if (n <= 0)
        return 0;
    if (pileInit(&p, n, sizeof *t))
        return 1;
    for (int i = 0; i < n; i++)
        empiler(&p, &t[i]);
    for (int i = 0; i < n; i++)
        depiler(&p, &t[i]);
    free(p.tab);
    return 0;
}

/* Application 2 : 1 si l'expression est bien parenthesee, 0 sinon, -1 si erreur */
int bienParenthesee(const char *s) {
    Pile p;
    if (pileInit(&p, (int)strlen(s) + 1, sizeof(char)))
        return -1;
    int ok = 1;
    for (; *s != '\0' && ok; s++) {
        if (strchr("([{", *s)) {
            empiler(&p, s);
        } else if (strchr(")]}", *s)) {
            char o;
            char attendu = *s == ')' ? '(' : *s == ']' ? '[' : '{';
            ok = depiler(&p, &o) == 0 && o == attendu;
        }
    }
    ok = ok && p.nb == 0;
    free(p.tab);
    return ok;
}

/* Application 4 : file circulaire de capacite N (nb distingue vide et pleine) */
#define N 8

typedef struct {
    int tab[N];
    int tete;
    int nb;
} File;

int enfiler(File *f, int x) {
    if (f->nb == N)
        return 1;
    f->tab[(f->tete + f->nb) % N] = x;
    f->nb++;
    return 0;
}

int defiler(File *f, int *x) {
    if (f->nb == 0)
        return 1;
    *x = f->tab[f->tete];
    f->tete = (f->tete + 1) % N;
    f->nb--;
    return 0;
}

/* Application 5 : guichet, clients donnes par ordre d'arrivee */
typedef struct {
    int numero, arrivee, duree;
} Client;

void guichet(const Client *c, int n) {
    int libre = 0; /* date a laquelle le guichet se libere */
    for (int i = 0; i < n; i++) { /* l'ordre du tableau est l'ordre FIFO */
        int debut = c[i].arrivee > libre ? c[i].arrivee : libre;
        libre = debut + c[i].duree;
        printf("client %d : debut %d, fin %d, attente %d\n",
               c[i].numero, debut, libre, debut - c[i].arrivee);
    }
}

/* Application 6 : parcours en largeur d'un graphe (matrice d'adjacence) */
#define S 6

void largeur(int adj[S][S], int depart) {
    File f = {{0}, 0, 0};
    int vu[S] = {0};
    int u;
    vu[depart] = 1;
    enfiler(&f, depart); /* S <= N : la file ne deborde jamais */
    while (defiler(&f, &u) == 0) {
        printf("%d ", u);
        for (int v = 0; v < S; v++)
            if (adj[u][v] && !vu[v]) {
                vu[v] = 1;
                enfiler(&f, v);
            }
    }
    printf("\n");
}

int main(void) {
    int t[] = {1, 2, 3, 4};
    if (inverser(t, 4))
        return 1;
    printf("%d %d %d %d\n", t[0], t[1], t[2], t[3]);

    printf("%d %d %d\n", bienParenthesee("{a[b](c)}"), bienParenthesee("([)]"),
           bienParenthesee("((("));

    File f = {{0}, 0, 0};
    int x, refus = 0;
    for (int i = 1; i <= N + 1; i++)
        refus += enfiler(&f, i);
    defiler(&f, &x);
    enfiler(&f, 99); /* reutilise la case liberee */
    printf("refus = %d, premier sorti = %d :", refus, x);
    while (defiler(&f, &x) == 0)
        printf(" %d", x);
    printf("\n");

    Client c[] = {{1, 0, 5}, {2, 2, 3}, {3, 12, 2}};
    guichet(c, 3);

    int adj[S][S] = {0};
    int arcs[][2] = {{0, 1}, {0, 2}, {1, 3}, {2, 4}, {3, 5}, {4, 5}};
    for (int i = 0; i < 6; i++)
        adj[arcs[i][0]][arcs[i][1]] = adj[arcs[i][1]][arcs[i][0]] = 1;
    largeur(adj, 0);
    return 0;
}
