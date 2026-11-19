#include <stdio.h>
#include <stdlib.h>

typedef struct Noeud {
    int info;
    struct Noeud *fg, *fd;
} Noeud;

/* Convention du cours : gauche < racine <= droite ; un doublon est rangé à droite. */
Noeud *inserer(Noeud *a, int e) {
    if (a == NULL) {
        Noeud *n = malloc(sizeof *n);
        if (n == NULL)
            exit(EXIT_FAILURE);
        n->info = e;
        n->fg = n->fd = NULL;
        return n;
    }
    if (a->info > e)
        a->fg = inserer(a->fg, e);
    else
        a->fd = inserer(a->fd, e);
    return a;
}

int recherche_iter(const Noeud *a, int x) {
    while (a != NULL && x != a->info)
        a = x < a->info ? a->fg : a->fd; /* à chaque étape, un sous-arbre est éliminé */
    return a != NULL;
}

Noeud *minimum(Noeud *a) { return a->fg != NULL ? minimum(a->fg) : a; }

/* Suppression : feuille, un seul fils, ou deux fils (remplacement par le successeur). */
Noeud *supprimer(Noeud *a, int x) {
    if (a == NULL) {
        printf("%d est introuvable\n", x);
        return NULL;
    }
    if (x < a->info) {
        a->fg = supprimer(a->fg, x);
    } else if (x > a->info) {
        a->fd = supprimer(a->fd, x);
    } else if (a->fg == NULL || a->fd == NULL) { /* feuille ou un seul fils */
        Noeud *fils = a->fg != NULL ? a->fg : a->fd;
        free(a);
        return fils;
    } else { /* deux fils : on copie le successeur puis on le supprime du sous-arbre droit */
        Noeud *s = minimum(a->fd);
        a->info = s->info;
        a->fd = supprimer(a->fd, s->info);
    }
    return a;
}

void infixe(const Noeud *a) {
    if (a) {
        infixe(a->fg);
        printf("%d ", a->info);
        infixe(a->fd);
    }
}
void liberer(Noeud *a) {
    if (a) {
        liberer(a->fg);
        liberer(a->fd);
        free(a);
    }
}
int hauteur(const Noeud *a) { /* hauteur = niveau maximal : un arbre vide ou une feuille seule valent -1 et 0 */
    if (a == NULL)
        return -1;
    int g = hauteur(a->fg), d = hauteur(a->fd);
    return 1 + (g > d ? g : d);
}

int main(void) {
    Noeud *a = NULL;
    int v[] = {20, 10, 59, 5, 15, 27, 70, 33, 55};
    for (int i = 0; i < 9; i++)
        a = inserer(a, v[i]);
    printf("infixe : ");
    infixe(a);
    printf("\nhauteur = %d, recherche 55 : %d, recherche 25 : %d\n", hauteur(a), recherche_iter(a, 55), recherche_iter(a, 25));
    a = inserer(a, 25); /* 25 > 20, < 59, < 27 : fils gauche de 27 */
    printf("apres insertion de 25 : ");
    infixe(a);
    printf("\n");
    a = supprimer(a, 5);  /* feuille */
    a = supprimer(a, 27); /* un fils gauche (25) et un fils droit (33) : deux fils */
    a = supprimer(a, 59); /* deux fils */
    a = supprimer(a, 99); /* absent */
    printf("apres suppressions : ");
    infixe(a);
    printf("\n");
    liberer(a);
    return 0;
}
