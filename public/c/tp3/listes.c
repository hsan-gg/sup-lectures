/* TP3, partie B : la file des tickets en attente (liste simplement chainee) */
#include <assert.h>
#include <stdio.h>
#include <stdlib.h>

typedef int TypeDonnee;

typedef struct Cell {
    TypeDonnee donnee;
    struct Cell *suivant;
} TypeCellule;

/* ---- Fournies (cours Listes) ---- */
TypeCellule *insererTete(TypeCellule *L, TypeDonnee x) {
    TypeCellule *nouveau = malloc(sizeof(TypeCellule));
    if (nouveau == NULL) return L;
    nouveau->donnee = x;
    nouveau->suivant = L;
    return nouveau;
}

TypeCellule *insererEnQueue(TypeCellule *L, TypeDonnee x) {
    TypeCellule *p, *nouveau = malloc(sizeof(TypeCellule));
    if (nouveau == NULL) return L;
    nouveau->donnee = x;
    nouveau->suivant = NULL;
    if (L == NULL) return nouveau;
    for (p = L; p->suivant != NULL; p = p->suivant) { }
    p->suivant = nouveau;
    return L;
}

void afficher(const TypeCellule *L) {
    for (const TypeCellule *p = L; p != NULL; p = p->suivant)
        printf("%d ", p->donnee);
    printf("\n");
}

void liberer(TypeCellule **pL) {
    TypeCellule *p;
    while (*pL != NULL) {
        p = *pL;
        *pL = (*pL)->suivant;
        free(p);
    }
}

/* ---- 1. Compter les tickets et controler le lot ---- */
int longueur(const TypeCellule *L) {
    int n = 0;
    for (; L != NULL; L = L->suivant)
        n++;
    return n;
}

long somme(const TypeCellule *L) {
    long s = 0;
    for (; L != NULL; L = L->suivant)
        s += L->donnee;
    return s;
}

/* ---- 2. Sauvegarder la file : un seul parcours, on garde l'adresse de la derniere copie ---- */
TypeCellule *copier(const TypeCellule *L) {
    TypeCellule *tete = NULL, *dernier = NULL;
    for (; L != NULL; L = L->suivant) {
        TypeCellule *nouveau = malloc(sizeof(TypeCellule));
        if (nouveau == NULL) {
            liberer(&tete);
            return NULL;
        }
        nouveau->donnee = L->donnee;
        nouveau->suivant = NULL;
        if (dernier == NULL)
            tete = nouveau;
        else
            dernier->suivant = nouveau;
        dernier = nouveau;
    }
    return tete;
}

/* ---- 3. Retirer toutes les occurrences de x ---- */
TypeCellule *supprimerToutes(TypeCellule *L, TypeDonnee x) {
    TypeCellule *p;
    while (L != NULL && L->donnee == x) { /* occurrences en tete : la tete change */
        p = L;
        L = L->suivant;
        free(p);
    }
    if (L == NULL) return NULL;
    TypeCellule *prec = L; /* prec->donnee != x */
    while (prec->suivant != NULL) {
        if (prec->suivant->donnee == x) {
            p = prec->suivant;
            prec->suivant = p->suivant;
            free(p);
        } else {
            prec = prec->suivant;
        }
    }
    return L;
}

/* ---- 4. Inserer x dans une liste triee par ordre croissant ---- */
TypeCellule *insererTrie(TypeCellule *L, TypeDonnee x) {
    if (L == NULL || x <= L->donnee)
        return insererTete(L, x); /* L inchangee si malloc echoue */
    TypeCellule *prec = L;
    while (prec->suivant != NULL && prec->suivant->donnee < x)
        prec = prec->suivant;
    TypeCellule *nouveau = malloc(sizeof(TypeCellule));
    if (nouveau == NULL) return L;
    nouveau->donnee = x;
    nouveau->suivant = prec->suivant;
    prec->suivant = nouveau;
    return L;
}

/* ---- Tests (exemples de l'enonce) ---- */
static TypeCellule *construire(const TypeDonnee *t, int n) {
    TypeCellule *L = NULL;
    for (int i = n - 1; i >= 0; i--)
        L = insererTete(L, t[i]);
    return L;
}

static int egale(const TypeCellule *L, const TypeDonnee *t, int n) {
    for (int i = 0; i < n; i++, L = L->suivant)
        if (L == NULL || L->donnee != t[i]) return 0;
    return L == NULL;
}

int main(void) {
    TypeCellule *L = construire((TypeDonnee[]){4, 8, 15}, 3);
    printf("4->8->15 : longueur = %d, somme = %ld\n", longueur(L), somme(L));
    assert(longueur(L) == 3 && somme(L) == 27);
    assert(longueur(NULL) == 0 && somme(NULL) == 0);

    TypeCellule *C = copier(L);
    C->donnee = 99; /* la copie est independante */
    printf("copie modifiee : ");
    afficher(C);
    printf("originale      : ");
    afficher(L);
    assert(egale(L, (TypeDonnee[]){4, 8, 15}, 3) && C != L && copier(NULL) == NULL);
    liberer(&C);
    liberer(&L);

    L = construire((TypeDonnee[]){2, 2, 1, 2, 3, 2}, 6);
    L = supprimerToutes(L, 2);
    printf("supprimerToutes(2->2->1->2->3->2, 2) : ");
    afficher(L);
    assert(egale(L, (TypeDonnee[]){1, 3}, 2));
    liberer(&L);
    L = construire((TypeDonnee[]){5, 5, 5}, 3);
    L = supprimerToutes(L, 5);
    assert(L == NULL);
    printf("supprimerToutes(5->5->5, 5) : liste vide\n");

    L = construire((TypeDonnee[]){1, 3, 5, 8}, 4);
    L = insererTrie(L, 4);
    L = insererTrie(L, 0);
    L = insererTrie(L, 9);
    printf("insererTrie 4, 0, 9 dans 1->3->5->8 : ");
    afficher(L);
    assert(egale(L, (TypeDonnee[]){0, 1, 3, 4, 5, 8, 9}, 7));
    liberer(&L);
    L = insererTrie(NULL, 7);
    assert(egale(L, (TypeDonnee[]){7}, 1));
    liberer(&L);
    printf("Tous les tests passent.\n");
    return 0;
}
