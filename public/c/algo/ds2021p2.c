#include <math.h>
#include <stdio.h>
#include <stdlib.h>

/* ---------- Exercice 1 : arbre binaire équilibré en poids (ABEP) ---------- */
typedef struct Noeud {
    int val;
    struct Noeud *fg, *fd;
} Noeud;

static Noeud *nd(int v, Noeud *g, Noeud *d) {
    Noeud *n = malloc(sizeof *n);
    if (n == NULL)
        exit(EXIT_FAILURE);
    *n = (Noeud){v, g, d};
    return n;
}
static void liberer(Noeud *a) {
    if (a) {
        liberer(a->fg);
        liberer(a->fd);
        free(a);
    }
}

int taille(const Noeud *a) { return a == NULL ? 0 : 1 + taille(a->fg) + taille(a->fd); }

/* Un ABEP a autant de nœuds à gauche qu'à droite : même condition dans chaque nœud ? Non : la
 * définition de l'énoncé ne porte que sur la racine (« son sous-arbre gauche et son sous-arbre droit »). */
int abep(const Noeud *a) { return taille(a->fg) == taille(a->fd); }

/* Variante « récursive à chaque nœud » : tous les nœuds sont équilibrés en poids. */
int abep_partout(const Noeud *a) { return a == NULL || (taille(a->fg) == taille(a->fd) && abep_partout(a->fg) && abep_partout(a->fd)); }

/* Première solution du corrigé, recopiée : renvoie 0 si « équilibré », sinon une valeur non nulle. */
int abep_corrige(const Noeud *a) {
    if (a == NULL)
        return -1;
    int m = abep_corrige(a->fg) + 1;
    int n = abep_corrige(a->fd) + 1;
    return m - n;
}

/* ---------- Exercice 2 : mesures de capteurs ---------- */
typedef struct {
    int num_c;
    double val;
    char type_c; /* 'H' humidité, 'T' température */
} Prise;
typedef struct {
    Prise t1[50];
    int n1;
} Mesure;
typedef struct {
    Mesure m[15];
    int n2;
} Mesures;

double moyenne_j(char type, const Mesures *ms) {
    double s = 0;
    int c = 0;
    for (int i = 0; i < ms->n2; i++)
        for (int j = 0; j < ms->m[i].n1; j++)
            if (ms->m[i].t1[j].type_c == type) {
                c++;
                s += ms->m[i].t1[j].val;
            }
    return c == 0 ? 0 : s / c; /* le test de c = 0 se fait après les deux boucles, pas dedans */
}

double ecart_type(char type, const Mesures *ms) {
    double moy = moyenne_j(type, ms), s = 0;
    int c = 0;
    for (int i = 0; i < ms->n2; i++)
        for (int j = 0; j < ms->m[i].n1; j++)
            if (ms->m[i].t1[j].type_c == type) {
                double v = ms->m[i].t1[j].val - moy;
                s += v * v;
                c++;
            }
    return c == 0 ? 0 : sqrt(s / c);
}

/* ---------- Exercice 3 : insertion dans une liste triée sur le champ p (tête et queue) ---------- */
typedef struct Cell {
    int d, p;
    struct Cell *next;
} Cell;
typedef struct {
    Cell *i, *o; /* premier et dernier maillon */
} Txx;

int ff(Txx *x, int aa, int bb) {
    Cell *temp = malloc(sizeof *temp), *y, *z;
    if (temp == NULL)
        return 0; /* COM2 : échec d'allocation */
    temp->d = aa;
    temp->p = bb;
    temp->next = NULL;
    if (x->i == NULL) {
        x->i = x->o = temp; /* liste vide */
    } else {
        y = z = x->i;
        while (y != NULL && bb > y->p) { /* chercher le premier maillon dont p est >= bb */
            z = y;
            y = y->next;
        }
        if (y == NULL) { /* insertion en fin */
            z->next = temp;
            x->o = temp;
        } else if (bb <= x->i->p) { /* insertion en tête */
            temp->next = x->i;
            x->i = temp;
        } else { /* insertion après z */
            temp->next = z->next;
            z->next = temp;
        }
    }
    return 1;
}

static void aff(const Txx *x) {
    for (const Cell *c = x->i; c != NULL; c = c->next)
        printf("(%d,%d) ", c->d, c->p);
    printf("\n");
}

int main(void) {
    /* 1) un arbre dont les sous-arbres ont 2 et 4 nœuds, et un ABEP vrai */
    Noeud *g = nd(1, nd(2, NULL, NULL), NULL);                                   /* 2 nœuds */
    Noeud *d = nd(3, nd(4, nd(5, NULL, NULL), NULL), nd(6, NULL, NULL));         /* 4 nœuds */
    Noeud *r1 = nd(0, g, d);
    printf("poids gauche = %d, droit = %d : abep = %d, version du corrige = %d (0 = equilibre)\n", taille(g), taille(d), abep(r1),
           abep_corrige(r1));
    Noeud *r2 = nd(0, nd(1, nd(2, NULL, NULL), NULL), nd(3, NULL, nd(4, NULL, NULL)));
    printf("2 et 2 nœuds : abep = %d, version du corrige = %d, partout = %d\n", abep(r2), abep_corrige(r2), abep_partout(r2));
    liberer(r1);
    liberer(r2);

    Mesures ms = {.n2 = 1};
    ms.m[0].n1 = 4;
    Prise p[4] = {{1, 20, 'T'}, {2, 40, 'H'}, {3, 24, 'T'}, {4, 60, 'H'}};
    for (int i = 0; i < 4; i++)
        ms.m[0].t1[i] = p[i];
    printf("moyenne T = %.1f, moyenne H = %.1f, ecart type H = %.1f\n", moyenne_j('T', &ms), moyenne_j('H', &ms), ecart_type('H', &ms));

    Txx x = {NULL, NULL};
    ff(&x, 10, 1);
    ff(&x, 11, 3);
    ff(&x, 12, 5);
    ff(&x, 0, 2);
    ff(&x, 1, 0);
    ff(&x, 2, 9);
    aff(&x);
    while (x.i != NULL) {
        Cell *s = x.i->next;
        free(x.i);
        x.i = s;
    }
    return 0;
}
