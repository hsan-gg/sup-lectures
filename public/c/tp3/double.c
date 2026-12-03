/* TP3, partie B : l'historique des tickets traites (liste doublement chainee) */
#include <assert.h>
#include <stdio.h>
#include <stdlib.h>

typedef int TypeDonnee;

typedef struct Cell {
    TypeDonnee donnee;
    struct Cell *precedent;
    struct Cell *suivant;
} TypeCellule;

/* ---- Fournies (adaptation du cours Listes p. 20-21) ---- */
TypeCellule *insererQueueDouble(TypeCellule *L, TypeDonnee x) {
    TypeCellule *p, *nouveau = malloc(sizeof(TypeCellule));
    if (nouveau == NULL) return L;
    nouveau->donnee = x;
    nouveau->suivant = NULL;
    nouveau->precedent = NULL;
    if (L == NULL) return nouveau;
    for (p = L; p->suivant != NULL; p = p->suivant) { }
    p->suivant = nouveau;
    nouveau->precedent = p;
    return L;
}

void libererDouble(TypeCellule **pL) {
    TypeCellule *p;
    while (*pL != NULL) {
        p = *pL;
        *pL = (*pL)->suivant;
        free(p);
    }
}

/* ---- 1. Rajouter un ticket oublie juste apres p ---- */
int insererApres(TypeCellule *p, TypeDonnee x) {
    if (p == NULL) return 1;
    TypeCellule *nouveau = malloc(sizeof(TypeCellule));
    if (nouveau == NULL) return 1;
    nouveau->donnee = x;
    nouveau->precedent = p;              /* les quatre affectations du cours p. 24 */
    nouveau->suivant = p->suivant;
    if (p->suivant != NULL)              /* p est la derniere cellule : pas de suivant a relier */
        p->suivant->precedent = nouveau;
    p->suivant = nouveau;
    return 0;
}

/* ---- 2. Supprimer la derniere occurrence de x (aller a la fin puis remonter) ---- */
TypeCellule *supprimerDerniere(TypeCellule *L, TypeDonnee x) {
    if (L == NULL) return NULL;
    TypeCellule *p = L;
    while (p->suivant != NULL)
        p = p->suivant;
    while (p != NULL && p->donnee != x)
        p = p->precedent;
    if (p == NULL) return L; /* x absent */
    if (p->precedent != NULL)
        p->precedent->suivant = p->suivant;
    else
        L = p->suivant;
    if (p->suivant != NULL)
        p->suivant->precedent = p->precedent;
    free(p);
    return L;
}

/* ---- Tests : la liste est verifiee dans les deux sens ---- */
static TypeCellule *construire(const TypeDonnee *t, int n) {
    TypeCellule *L = NULL;
    for (int i = 0; i < n; i++)
        L = insererQueueDouble(L, t[i]);
    return L;
}

static int egale(const TypeCellule *L, const TypeDonnee *t, int n) {
    const TypeCellule *dernier = NULL;
    if (L != NULL && L->precedent != NULL) return 0;
    for (int i = 0; i < n; i++, L = L->suivant) {
        if (L == NULL || L->donnee != t[i]) return 0;
        dernier = L;
    }
    if (L != NULL) return 0;
    for (int i = n - 1; i >= 0; i--, dernier = dernier->precedent)
        if (dernier == NULL || dernier->donnee != t[i]) return 0;
    return dernier == NULL;
}

static void afficher2(const TypeCellule *L) {
    for (; L != NULL; L = L->suivant)
        printf("%d%s", L->donnee, L->suivant ? " <-> " : "");
    printf("\n");
}

int main(void) {
    TypeCellule *L = construire((TypeDonnee[]){1, 2, 4}, 3);
    assert(insererApres(L->suivant, 3) == 0);         /* au milieu */
    assert(insererApres(L->suivant->suivant->suivant, 5) == 0); /* apres la derniere */
    assert(insererApres(NULL, 9) == 1);
    printf("insererApres : ");
    afficher2(L);
    assert(egale(L, (TypeDonnee[]){1, 2, 3, 4, 5}, 5));
    libererDouble(&L);

    L = construire((TypeDonnee[]){1, 2, 3, 2, 4}, 5);
    L = supprimerDerniere(L, 2);
    printf("supprimerDerniere(1<->2<->3<->2<->4, 2) : ");
    afficher2(L);
    assert(egale(L, (TypeDonnee[]){1, 2, 3, 4}, 4));
    L = supprimerDerniere(L, 1);                      /* en tete */
    L = supprimerDerniere(L, 4);                      /* en queue */
    L = supprimerDerniere(L, 8);                      /* absent */
    assert(egale(L, (TypeDonnee[]){2, 3}, 2));
    libererDouble(&L);

    L = construire((TypeDonnee[]){7}, 1);
    L = supprimerDerniere(L, 7);
    assert(L == NULL);
    printf("supprimerDerniere(7, 7) : liste vide\n");
    printf("Tous les tests passent.\n");
    return 0;
}
