/* Listes chainees : operations du cours et exercices 1 a 6 */
#include <stdio.h>
#include <stdlib.h>

typedef int TypeDonnee;

typedef struct Cell {
    TypeDonnee donnee;
    struct Cell *suivant;
} TypeCellule;

typedef struct CellD {
    TypeDonnee donnee;
    struct CellD *precedent;
    struct CellD *suivant;
} CelluleD;

TypeCellule *insererTete(TypeCellule *L, TypeDonnee x) {
    TypeCellule *nouveau = malloc(sizeof *nouveau);
    if (nouveau == NULL) {
        fprintf(stderr, "Erreur d'allocation\n");
        exit(EXIT_FAILURE);
    }
    nouveau->donnee = x;
    nouveau->suivant = L;
    return nouveau;
}

TypeCellule *insererQueue(TypeCellule *L, TypeDonnee x) {
    TypeCellule *nouveau = insererTete(NULL, x);
    if (L == NULL)
        return nouveau;
    TypeCellule *p = L;
    while (p->suivant != NULL)
        p = p->suivant;
    p->suivant = nouveau;
    return L;
}

void afficher(const TypeCellule *L) {
    for (; L != NULL; L = L->suivant)
        printf("%d ", L->donnee);
    printf("\n");
}

void liberer(TypeCellule **pL) {
    while (*pL != NULL) {
        TypeCellule *p = *pL;
        *pL = p->suivant;
        free(p);
    }
}

/* Exercice 1 : somme et longueur */
void sommeLongueur(const TypeCellule *L, long *somme, int *longueur) {
    *somme = 0;
    *longueur = 0;
    for (; L != NULL; L = L->suivant) {
        *somme += L->donnee;
        (*longueur)++;
    }
}

/* Exercice 2 : copie independante (un pointeur sur le dernier lien : O(n)) */
TypeCellule *copier(const TypeCellule *L) {
    TypeCellule *tete = NULL;
    TypeCellule **fin = &tete;
    for (; L != NULL; L = L->suivant) {
        *fin = insererTete(NULL, L->donnee);
        fin = &(*fin)->suivant;
    }
    return tete;
}

/* Exercice 3 : supprimer toutes les occurrences */
TypeCellule *supprimerToutes(TypeCellule *L, TypeDonnee x) {
    TypeCellule **lien = &L;
    while (*lien != NULL) {
        if ((*lien)->donnee == x) {
            TypeCellule *p = *lien;
            *lien = p->suivant;
            free(p);
        } else {
            lien = &(*lien)->suivant;
        }
    }
    return L;
}

/* Exercice 4 : concatener (L2 appartient ensuite au resultat) */
TypeCellule *concatener(TypeCellule *L1, TypeCellule *L2) {
    TypeCellule **lien = &L1;
    while (*lien != NULL)
        lien = &(*lien)->suivant;
    *lien = L2;
    return L1;
}

/* Exercice 5 : insertion dans une liste triee (ordre croissant) */
TypeCellule *insererTriee(TypeCellule *L, TypeDonnee x) {
    TypeCellule **lien = &L;
    while (*lien != NULL && (*lien)->donnee < x)
        lien = &(*lien)->suivant;
    *lien = insererTete(*lien, x);
    return L;
}

CelluleD *insererQueueDouble(CelluleD *L, TypeDonnee x) {
    CelluleD *nouveau = malloc(sizeof *nouveau);
    if (nouveau == NULL) {
        fprintf(stderr, "Erreur d'allocation\n");
        exit(EXIT_FAILURE);
    }
    nouveau->donnee = x;
    nouveau->suivant = NULL;
    nouveau->precedent = NULL;
    if (L == NULL)
        return nouveau;
    CelluleD *p = L;
    while (p->suivant != NULL)
        p = p->suivant;
    p->suivant = nouveau;
    nouveau->precedent = p;
    return L;
}

/* Exercice 6 : supprimer la derniere occurrence (liste double) */
CelluleD *supprimerDerniere(CelluleD *L, TypeDonnee x) {
    CelluleD *trouve = NULL;
    for (CelluleD *p = L; p != NULL; p = p->suivant)
        if (p->donnee == x)
            trouve = p;
    if (trouve == NULL)
        return L;
    if (trouve->precedent != NULL)
        trouve->precedent->suivant = trouve->suivant;
    else
        L = trouve->suivant;
    if (trouve->suivant != NULL)
        trouve->suivant->precedent = trouve->precedent;
    free(trouve);
    return L;
}

int main(void) {
    TypeCellule *L = NULL;
    int saisie[] = {4, 7, 4, 9, 4};
    for (int i = 0; i < 5; i++)
        L = insererQueue(L, saisie[i]);
    afficher(L);

    long s;
    int n;
    sommeLongueur(L, &s, &n);
    printf("somme = %ld, longueur = %d\n", s, n);

    TypeCellule *C = copier(L);
    L = supprimerToutes(L, 4);
    afficher(L);
    afficher(C);

    L = concatener(L, C); /* C ne doit plus etre liberee seule */
    afficher(L);

    TypeCellule *T = NULL;
    for (int i = 0; i < 5; i++)
        T = insererTriee(T, saisie[i]);
    afficher(T);

    CelluleD *D = NULL;
    for (int i = 0; i < 5; i++)
        D = insererQueueDouble(D, saisie[i]);
    D = supprimerDerniere(D, 4);
    for (CelluleD *p = D; p != NULL; p = p->suivant)
        printf("%d ", p->donnee);
    printf("\n");

    liberer(&L);
    liberer(&T);
    while (D != NULL) {
        CelluleD *p = D;
        D = D->suivant;
        free(p);
    }
    return 0;
}
