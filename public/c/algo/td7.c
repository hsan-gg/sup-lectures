#include <stdio.h>
#include <stdlib.h>

typedef struct Noeud {
    int val;
    struct Noeud *suiv;
} Noeud;

static Noeud *creer(int v, Noeud *suiv) {
    Noeud *n = malloc(sizeof *n);
    if (n == NULL)
        exit(EXIT_FAILURE);
    n->val = v;
    n->suiv = suiv;
    return n;
}
static Noeud *depuis(const int *t, int n) {
    Noeud *l = NULL;
    for (int i = n - 1; i >= 0; i--)
        l = creer(t[i], l);
    return l;
}
static void aff(const Noeud *l) {
    for (; l != NULL; l = l->suiv)
        printf("%d ", l->val);
    printf("\n");
}
static void liberer(Noeud *l) {
    while (l != NULL) {
        Noeud *s = l->suiv;
        free(l);
        l = s;
    }
}

/* Ex. 1 : ne garder que la première occurrence de chaque élément. */
void sans_doublons(Noeud *l) {
    for (Noeud *p = l; p != NULL; p = p->suiv) {
        Noeud *prec = p;
        while (prec->suiv != NULL) {
            if (prec->suiv->val == p->val) {
                Noeud *d = prec->suiv;
                prec->suiv = d->suiv;
                free(d);
            } else {
                prec = prec->suiv;
            }
        }
    }
}

/* Ex. 2 : fusion de deux listes triées (les cellules sont rattachées, pas copiées). */
Noeud *fusion(Noeud *a, Noeud *b) {
    Noeud tete = {0, NULL}, *q = &tete; /* cellule factice : évite le cas de la tête */
    while (a != NULL && b != NULL) {
        if (a->val <= b->val) {
            q->suiv = a;
            a = a->suiv;
        } else {
            q->suiv = b;
            b = b->suiv;
        }
        q = q->suiv;
    }
    q->suiv = a != NULL ? a : b;
    return tete.suiv;
}

/* Ex. 3 : supprimer récursivement toutes les occurrences de x. */
Noeud *supprimer_tout(Noeud *l, int x) {
    if (l == NULL)
        return NULL;
    l->suiv = supprimer_tout(l->suiv, x);
    if (l->val == x) {
        Noeud *reste = l->suiv;
        free(l);
        return reste;
    }
    return l;
}

/* Ex. 4 : la ronde (Josephus) avec une liste circulaire : le k-ème enfant quitte la ronde. */
void ronde(int n, int k) {
    Noeud *dernier = NULL;
    for (int i = n; i >= 1; i--) { /* construction 1 -> 2 -> ... -> n -> 1 */
        Noeud *c = creer(i, NULL);
        if (dernier == NULL) {
            c->suiv = c;
            dernier = c;
        } else {
            c->suiv = dernier->suiv;
            dernier->suiv = c;
        }
    }
    Noeud *prec = dernier; /* prec précède l'enfant par lequel on commence (le 1) */
    while (prec->suiv != prec) {
        for (int i = 1; i < k; i++)
            prec = prec->suiv;
        Noeud *sort = prec->suiv;
        printf("%d ", sort->val);
        prec->suiv = sort->suiv;
        free(sort);
    }
    printf("%d\n", prec->val);
    free(prec);
}

/* Ex. 5 : liste doublement chaînée. */
typedef struct DNoeud {
    int val;
    struct DNoeud *prec, *suiv;
} DNoeud;

static DNoeud *dcreer(int v) {
    DNoeud *n = malloc(sizeof *n);
    if (n == NULL)
        exit(EXIT_FAILURE);
    n->val = v;
    n->prec = n->suiv = NULL;
    return n;
}

DNoeud *d_inserer_trie(DNoeud *tete, int x) {
    DNoeud *n = dcreer(x), *p = tete, *prec = NULL;
    while (p != NULL && p->val < x) {
        prec = p;
        p = p->suiv;
    }
    n->prec = prec;
    n->suiv = p;
    if (p != NULL)
        p->prec = n;
    if (prec == NULL)
        return n;
    prec->suiv = n;
    return tete;
}

/* Supprimer chaque élément qui précède une occurrence de x. */
DNoeud *d_supprimer_avant(DNoeud *tete, int x) {
    DNoeud *p = tete;
    while (p != NULL) {
        DNoeud *suivant = p->suiv;
        if (suivant != NULL && suivant->val == x) { /* p précède une occurrence de x */
            if (p->prec != NULL)
                p->prec->suiv = suivant;
            else
                tete = suivant;
            suivant->prec = p->prec;
            free(p);
        }
        p = suivant;
    }
    return tete;
}

static void daff(const DNoeud *l) {
    for (; l != NULL; l = l->suiv)
        printf("%d ", l->val);
    printf("\n");
}
static void dliberer(DNoeud *l) {
    while (l != NULL) {
        DNoeud *s = l->suiv;
        free(l);
        l = s;
    }
}

int main(void) {
    Noeud *l = depuis((int[]){3, 1, 3, 2, 1, 4}, 6);
    sans_doublons(l);
    aff(l);
    liberer(l);

    Noeud *f = fusion(depuis((int[]){1, 4, 9}, 3), depuis((int[]){2, 3, 10, 11}, 4));
    aff(f);
    f = supprimer_tout(f, 3);
    aff(f);
    liberer(f);

    ronde(7, 3);

    DNoeud *d = NULL;
    int v[] = {5, 2, 8, 1, 9, 5};
    for (int i = 0; i < 6; i++)
        d = d_inserer_trie(d, v[i]);
    daff(d);
    dliberer(d);

    DNoeud *e = NULL, *dernier = NULL;
    int ex[] = {6, 2, 4, 8, 6, 7, 0, 4, 5, 2};
    for (int i = 0; i < 10; i++) {
        DNoeud *n = dcreer(ex[i]);
        if (dernier == NULL)
            e = n;
        else {
            dernier->suiv = n;
            n->prec = dernier;
        }
        dernier = n;
    }
    e = d_supprimer_avant(e, 4);
    daff(e);
    dliberer(e);
    return 0;
}
