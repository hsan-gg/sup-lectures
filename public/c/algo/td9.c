#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct Arbre {
    int val;
    struct Arbre *fg, *fd;
} Arbre;

Arbre *noeud(int v, Arbre *g, Arbre *d) {
    Arbre *a = malloc(sizeof *a);
    if (a == NULL)
        exit(EXIT_FAILURE);
    a->val = v;
    a->fg = g;
    a->fd = d;
    return a;
}
void liberer(Arbre *a) {
    if (a == NULL)
        return;
    liberer(a->fg);
    liberer(a->fd);
    free(a);
}

/* Ex. 1 : les trois parcours en profondeur diffèrent par le moment où l'on traite la racine. */
void prefixe(const Arbre *a) { if (a) { printf("%d ", a->val); prefixe(a->fg); prefixe(a->fd); } }
void infixe(const Arbre *a) { if (a) { infixe(a->fg); printf("%d ", a->val); infixe(a->fd); } }
void postfixe(const Arbre *a) { if (a) { postfixe(a->fg); postfixe(a->fd); printf("%d ", a->val); } }

#define MAXP 128
/* Versions itératives avec une pile explicite. */
void prefixe_it(const Arbre *a) {
    const Arbre *pile[MAXP];
    int n = 0;
    if (a)
        pile[n++] = a;
    while (n > 0) {
        const Arbre *c = pile[--n];
        printf("%d ", c->val);
        if (c->fd)
            pile[n++] = c->fd; /* le fils droit est empilé d'abord : le gauche sort le premier */
        if (c->fg)
            pile[n++] = c->fg;
    }
}
void infixe_it(const Arbre *a) {
    const Arbre *pile[MAXP], *q = a;
    int n = 0;
    while (q != NULL || n > 0) {
        while (q != NULL) {
            pile[n++] = q;
            q = q->fg;
        }
        q = pile[--n];
        printf("%d ", q->val);
        q = q->fd;
    }
}
/* Postfixe : chaque nœud est empilé deux fois (indicateur 1 : fils droit à visiter, 2 : à traiter). */
void postfixe_it(const Arbre *a) {
    const Arbre *pile[MAXP], *q = a;
    int ind[MAXP], n = 0;
    while (q != NULL || n > 0) {
        while (q != NULL) {
            pile[n] = q;
            ind[n++] = 1;
            q = q->fg;
        }
        n--;
        const Arbre *c = pile[n];
        if (ind[n] == 1) {
            pile[n] = c;
            ind[n++] = 2; /* on le remet : il sera traité après son sous-arbre droit */
            q = c->fd;    /* c'est bien le fils droit du nœud dépilé, pas de q (qui vaut NULL ici) */
        } else {
            printf("%d ", c->val);
        }
    }
}

/* Ex. 2 : propriétés. */
int taille(const Arbre *a) { return a ? 1 + taille(a->fg) + taille(a->fd) : 0; }
int hauteur(const Arbre *a) {
    if (!a)
        return 0;
    int g = hauteur(a->fg), d = hauteur(a->fd);
    return 1 + (g > d ? g : d);
}
int feuille(const Arbre *a) { return a && !a->fg && !a->fd; }
int nb_feuilles(const Arbre *a) { return !a ? 0 : feuille(a) ? 1 : nb_feuilles(a->fg) + nb_feuilles(a->fd); }

/* Arbre ordonné (ABR) selon le cours : valeurs du sous-arbre gauche < racine <= valeurs du sous-arbre droit
 * (un doublon est rangé à droite). On transmet les bornes : lo inclus, hi exclu. */
int ordonne_bornes(const Arbre *a, long lo, long hi) {
    if (!a)
        return 1;
    if (a->val < lo || a->val >= hi)
        return 0;
    return ordonne_bornes(a->fg, lo, a->val) && ordonne_bornes(a->fd, a->val, hi);
}
int ordonne(const Arbre *a) { return ordonne_bornes(a, -1000000000L, 1000000000L); }

/* Variante du corrigé du Drive, recopiée : compare chaque nœud à ses fils directs, avec le sens inverse du cours. */
int ord_grd_corrige(const Arbre *a) {
    int res = 1;
    if (a) {
        if (a->fg)
            res = a->val < a->fg->val;
        if (a->fd)
            res = res && a->val >= a->fd->val;
    }
    return res;
}
int ordonne_corrige(const Arbre *a) { return !a ? 1 : ord_grd_corrige(a) && ordonne_corrige(a->fg) && ordonne_corrige(a->fd); }

/* « Normal » : au moins un nœud a deux fils. */
int normal(const Arbre *a) {
    if (!a || feuille(a))
        return 0;
    if (a->fg && a->fd)
        return 1;
    return normal(a->fg ? a->fg : a->fd);
}

/* Mot : concaténation des feuilles (valeurs lues comme des lettres) dans l'ordre de lecture. */
void mot(const Arbre *a, char *res) {
    if (!a)
        return;
    if (feuille(a)) {
        size_t n = strlen(res);
        res[n] = (char)a->val;
        res[n + 1] = '\0';
    } else {
        mot(a->fg, res);
        mot(a->fd, res);
    }
}

/* Ex. 3 : parcours en largeur avec une file. */
void largeur(const Arbre *a) {
    const Arbre *file[MAXP];
    int tete = 0, queue = 0;
    if (a)
        file[queue++] = a;
    while (tete < queue) {
        const Arbre *q = file[tete++];
        printf("%d ", q->val);
        if (q->fg)
            file[queue++] = q->fg;
        if (q->fd)
            file[queue++] = q->fd;
    }
}

/* Recherche dans un arbre ordonné, version itérative. */
int recherche(const Arbre *a, int v) {
    while (a != NULL) {
        if (a->val == v)
            return 1;
        a = v < a->val ? a->fg : a->fd;
    }
    return 0;
}

/* Tri d'un tableau : on construit un arbre ordonné, puis un parcours infixe donne les valeurs triées. */
Arbre *inserer(Arbre *a, int v) {
    if (!a)
        return noeud(v, NULL, NULL);
    if (v < a->val)
        a->fg = inserer(a->fg, v);
    else /* v >= racine : les doublons vont à droite, comme dans le cours */
        a->fd = inserer(a->fd, v);
    return a;
}
int remplir_infixe(const Arbre *a, int *t, int k) {
    if (!a)
        return k;
    k = remplir_infixe(a->fg, t, k);
    t[k++] = a->val;
    return remplir_infixe(a->fd, t, k);
}

int main(void) {
    /*      4
     *     / \
     *    2   6
     *   / \   \
     *  1   3   7   */
    Arbre *a = noeud(4, noeud(2, noeud(1, NULL, NULL), noeud(3, NULL, NULL)), noeud(6, NULL, noeud(7, NULL, NULL)));
    printf("prefixe  : "); prefixe(a); printf("| "); prefixe_it(a); printf("\n");
    printf("infixe   : "); infixe(a); printf("| "); infixe_it(a); printf("\n");
    printf("postfixe : "); postfixe(a); printf("| "); postfixe_it(a); printf("\n");
    printf("largeur  : "); largeur(a); printf("\n");
    printf("taille %d, hauteur %d, feuilles %d, ordonne %d, normal %d\n", taille(a), hauteur(a), nb_feuilles(a), ordonne(a), normal(a));
    printf("recherche 3 : %d, recherche 5 : %d\n", recherche(a, 3), recherche(a, 5));
    printf("ordonne (corrige du Drive) sur cet ABR : %d\n", ordonne_corrige(a));

    /* arbre non ordonné au sens ABR alors que chaque nœud est « bien » rangé vis-à-vis de ses fils */
    Arbre *b = noeud(5, noeud(3, NULL, noeud(7, NULL, NULL)), noeud(8, NULL, NULL));
    printf("arbre b : ordonne = %d\n", ordonne(b)); /* 7 est dans le sous-arbre gauche de 5 */

    Arbre *m = noeud('A', noeud('B', NULL, NULL), noeud('C', noeud('D', NULL, NULL), NULL));
    char w[16] = "";
    mot(m, w);
    printf("mot = %s\n", w);

    int t[] = {5, 2, 8, 1, 9, 3}, r[6];
    Arbre *abr = NULL;
    for (int i = 0; i < 6; i++)
        abr = inserer(abr, t[i]);
    remplir_infixe(abr, r, 0);
    for (int i = 0; i < 6; i++)
        printf("%d ", r[i]);
    printf("\n");
    liberer(a); liberer(b); liberer(m); liberer(abr);
    return 0;
}
