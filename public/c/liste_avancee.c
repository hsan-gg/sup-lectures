#include <stdio.h>
#include <stdlib.h>

/* ---- Liste doublement chaînée ---- */
typedef struct DNoeud {
    int val;
    struct DNoeud *prec, *suiv;
} DNoeud;

DNoeud *d_inserer_tete(DNoeud *tete, int v) {
    DNoeud *n = malloc(sizeof *n);
    if (n == NULL)
        return tete;
    n->val = v;
    n->prec = NULL;
    n->suiv = tete;
    if (tete != NULL)
        tete->prec = n;
    return n;
}

/* Suppression en O(1) quand on connaît déjà le maillon : pas besoin de « prec » externe. */
DNoeud *d_supprimer(DNoeud *tete, DNoeud *x) {
    if (x->prec != NULL)
        x->prec->suiv = x->suiv;
    else
        tete = x->suiv;
    if (x->suiv != NULL)
        x->suiv->prec = x->prec;
    free(x);
    return tete;
}

void d_afficher_deux_sens(DNoeud *tete) {
    DNoeud *p = tete, *dernier = NULL;
    for (; p != NULL; p = p->suiv) {
        printf("%d ", p->val);
        dernier = p;
    }
    printf("| ");
    for (p = dernier; p != NULL; p = p->prec)
        printf("%d ", p->val);
    printf("\n");
}

/* ---- Liste circulaire simple (on garde le dernier maillon) ---- */
typedef struct CNoeud {
    int val;
    struct CNoeud *suiv;
} CNoeud;

/* Insertion en queue en O(1) : le dernier pointe sur le premier. */
CNoeud *c_inserer_queue(CNoeud *dernier, int v) {
    CNoeud *n = malloc(sizeof *n);
    if (n == NULL)
        return dernier;
    n->val = v;
    if (dernier == NULL) {
        n->suiv = n; /* un seul maillon : il pointe sur lui-même */
    } else {
        n->suiv = dernier->suiv;
        dernier->suiv = n;
    }
    return n;
}

void c_afficher(CNoeud *dernier) {
    if (dernier == NULL) {
        printf("(vide)\n");
        return;
    }
    CNoeud *p = dernier->suiv; /* premier maillon */
    do {
        printf("%d ", p->val);
        p = p->suiv;
    } while (p != dernier->suiv); /* test en fin de boucle : arrêt au retour au début */
    printf("\n");
}

/* ---- Versions récursives sur la liste simple ---- */
typedef struct Noeud {
    int val;
    struct Noeud *suiv;
} Noeud;

Noeud *s_inserer_tete(Noeud *t, int v) {
    Noeud *n = malloc(sizeof *n);
    if (n == NULL)
        return t;
    n->val = v;
    n->suiv = t;
    return n;
}

int longueur_rec(Noeud *t) { return t == NULL ? 0 : 1 + longueur_rec(t->suiv); }

void afficher_inverse_rec(Noeud *t) {
    if (t == NULL)
        return;
    afficher_inverse_rec(t->suiv); /* d'abord la suite, puis l'élément courant */
    printf("%d ", t->val);
}

Noeud *supprimer_rec(Noeud *t, int v) {
    if (t == NULL)
        return NULL;
    if (t->val == v) {
        Noeud *reste = t->suiv;
        free(t);
        return reste;
    }
    t->suiv = supprimer_rec(t->suiv, v);
    return t;
}

void liberer_rec(Noeud *t) {
    if (t == NULL)
        return;
    liberer_rec(t->suiv);
    free(t);
}

int main(void) {
    DNoeud *d = NULL;
    for (int i = 1; i <= 4; i++)
        d = d_inserer_tete(d, i);
    printf("Double (sens direct | sens inverse) : ");
    d_afficher_deux_sens(d);
    d = d_supprimer(d, d->suiv); /* supprime 3 */
    printf("Apres suppression de 3 : ");
    d_afficher_deux_sens(d);
    while (d != NULL)
        d = d_supprimer(d, d);

    CNoeud *c = NULL, *p;
    for (int i = 1; i <= 4; i++)
        c = c_inserer_queue(c, i);
    printf("Circulaire : ");
    c_afficher(c);
    p = c->suiv;
    c->suiv = NULL; /* casse le cycle avant de libérer */
    while (p != NULL) {
        CNoeud *q = p->suiv;
        free(p);
        p = q;
    }

    Noeud *t = NULL;
    for (int i = 4; i >= 1; i--)
        t = s_inserer_tete(t, i);
    printf("Longueur recursive : %d\n", longueur_rec(t));
    printf("Affichage inverse : ");
    afficher_inverse_rec(t);
    printf("\n");
    t = supprimer_rec(t, 3);
    printf("Apres suppression recursive de 3, longueur : %d\n", longueur_rec(t));
    liberer_rec(t);
    return 0;
}
