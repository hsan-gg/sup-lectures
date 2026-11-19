#include <stdio.h>
#include <stdlib.h>

typedef struct Noeud {
    int val;
    struct Noeud *suiv;
} Noeud;

Noeud *creer(int v, Noeud *suiv) {
    Noeud *n = malloc(sizeof *n);
    if (n == NULL)
        exit(EXIT_FAILURE); /* échec d'allocation : arrêt franc plutôt qu'une liste tronquée */
    n->val = v;
    n->suiv = suiv;
    return n;
}

void afficher(Noeud *t) {
    for (; t != NULL; t = t->suiv)
        printf("%d -> ", t->val);
    printf("NIL\n");
}

void liberer(Noeud *t) {
    while (t != NULL) {
        Noeud *suivant = t->suiv;
        free(t);
        t = suivant;
    }
}

/* Exercice 1 : inverser la liste en place, avec trois pointeurs. */
Noeud *inverser(Noeud *t) {
    Noeud *prec = NULL;
    while (t != NULL) {
        Noeud *suivant = t->suiv; /* sauvegarde avant de rompre le chaînage */
        t->suiv = prec;
        prec = t;
        t = suivant;
    }
    return prec;
}

/* Exercice 2 : insérer dans une liste triée croissante. */
Noeud *inserer_trie(Noeud *t, int v) {
    if (t == NULL || v <= t->val)
        return creer(v, t);
    Noeud *p = t;
    while (p->suiv != NULL && p->suiv->val < v)
        p = p->suiv;
    p->suiv = creer(v, p->suiv);
    return t;
}

/* Exercice 3 : supprimer les doublons d'une liste triée. */
void epurer_doublons(Noeud *t) {
    while (t != NULL && t->suiv != NULL) {
        if (t->val == t->suiv->val) {
            Noeud *doublon = t->suiv;
            t->suiv = doublon->suiv;
            free(doublon);
        } else {
            t = t->suiv;
        }
    }
}

/* Exercice 4 : concaténer deux listes (la seconde est rattachée, pas copiée). */
Noeud *concatener(Noeud *a, Noeud *b) {
    if (a == NULL)
        return b;
    Noeud *p = a;
    while (p->suiv != NULL)
        p = p->suiv;
    p->suiv = b;
    return a;
}

int main(void) {
    Noeud *t = NULL;
    int valeurs[] = {5, 1, 4, 1, 3, 4};
    for (int i = 0; i < 6; i++)
        t = inserer_trie(t, valeurs[i]);
    printf("Liste triee : ");
    afficher(t);
    epurer_doublons(t);
    printf("Sans doublons : ");
    afficher(t);
    t = inverser(t);
    printf("Inversee : ");
    afficher(t);
    Noeud *u = creer(9, creer(8, NULL));
    t = concatener(t, u);
    printf("Concatenee avec 9 -> 8 : ");
    afficher(t);
    liberer(t); /* u est désormais chaînée à t : un seul liberer */
    return 0;
}
