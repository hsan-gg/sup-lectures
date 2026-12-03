/* TP3, partie B : le bac des tickets mis de cote (pile par liste chainee) */
#include <assert.h>
#include <stdio.h>
#include <stdlib.h>

typedef int TypeDonnee;

typedef struct Cell {
    TypeDonnee donnee;
    struct Cell *suivant;
} TypeCellule;

typedef TypeCellule *Pile;

/* ---- A ecrire ---- */
Pile Initialiser(void) { return NULL; }

int EstVide(Pile P) { return P == NULL; } /* ecrite en premier : Depiler l'utilise */

int AccederSommet(Pile P, TypeDonnee *x) {
    if (EstVide(P)) return 1;
    *x = P->donnee;
    return 0;
}

void Vider(Pile *pP) {
    TypeCellule *q;
    while (*pP != NULL) {
        q = *pP;
        *pP = (*pP)->suivant;
        free(q);
    }
}

/* ---- Fournies (cours Piles/Files) ---- */
int Empiler(Pile *pP, TypeDonnee x) {
    TypeCellule *q = malloc(sizeof(TypeCellule));
    if (q == NULL) return 1;
    q->donnee = x;
    q->suivant = *pP;
    *pP = q;
    return 0;
}

int Depiler(Pile *pP, TypeDonnee *x) {
    TypeCellule *q;
    if (EstVide(*pP)) return 1;
    *x = (*pP)->donnee;
    q = *pP;
    *pP = (*pP)->suivant;
    free(q);
    return 0;
}

int main(void) {
    Pile bac = Initialiser();
    TypeDonnee x = -1;
    assert(EstVide(bac) && AccederSommet(bac, &x) == 1 && x == -1);
    assert(Empiler(&bac, 12) == 0 && Empiler(&bac, 17) == 0 && Empiler(&bac, 21) == 0);
    assert(AccederSommet(bac, &x) == 0 && x == 21);
    assert(Depiler(&bac, &x) == 0 && x == 21);   /* on reprend le dernier mis de cote */
    assert(AccederSommet(bac, &x) == 0 && x == 17);
    printf("sommet apres un Depiler : %d\n", x);
    Vider(&bac);
    assert(EstVide(bac) && Depiler(&bac, &x) == 1);
    printf("Vider : bac vide\nTous les tests passent.\n");
    return 0;
}
