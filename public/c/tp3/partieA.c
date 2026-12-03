/* TP3, partie A : verification des questions 4, 6, 8, 9 et 10 */
#include <stdio.h>
#include <stdlib.h>

typedef int TypeDonnee;

/* Q4 : liste simplement chainee du cours */
typedef struct Cell {
    TypeDonnee donnee;
    struct Cell *suivant;
} TypeCellule;

TypeCellule *insererTete(TypeCellule *L, TypeDonnee x) {
    TypeCellule *nouveau = malloc(sizeof(TypeCellule));
    if (nouveau == NULL) return L;
    nouveau->donnee = x;
    nouveau->suivant = L;
    return nouveau;
}

void afficher(TypeCellule *L) {
    for (TypeCellule *p = L; p != NULL; p = p->suivant)
        printf("%d ", p->donnee);
    printf("\n");
}

void liberer(TypeCellule **pL) {
    while (*pL != NULL) {
        TypeCellule *p = *pL;
        *pL = (*pL)->suivant;
        free(p);
    }
}

/* Q6 : liste doublement chainee et afficherAllerRetour de l'enonce */
typedef struct CellD {
    TypeDonnee donnee;
    struct CellD *precedent;
    struct CellD *suivant;
} CelluleD;

void afficherAllerRetour(CelluleD *L) {
    CelluleD *p = L;
    if (p == NULL) return;
    while (p->suivant != NULL) {
        printf("%d ", p->donnee);
        p = p->suivant;
    }
    printf("%d ", p->donnee);
    while (p != NULL) {
        printf("%d ", p->donnee);
        p = p->precedent;
    }
}

/* Q9 : pile par tableau du cours */
typedef struct {
    int nb_elem;
    int nb_elem_max;
    TypeDonnee *tab;
} Pile;

Pile PileInitialiser(int capacite) {
    Pile P;
    P.nb_elem = 0;
    P.nb_elem_max = capacite;
    P.tab = malloc(capacite * sizeof(TypeDonnee));
    return P;
}
int PileEstVide(Pile P) { return P.nb_elem == 0; }
int PileEstPleine(Pile P) { return P.nb_elem >= P.nb_elem_max; }
int Empiler(Pile *pP, TypeDonnee x) {
    if (PileEstPleine(*pP)) return 1;
    pP->tab[pP->nb_elem] = x;
    pP->nb_elem++;
    return 0;
}
int Depiler(Pile *pP, TypeDonnee *x) {
    if (PileEstVide(*pP)) return 1;
    *x = pP->tab[pP->nb_elem - 1];
    pP->nb_elem--;
    return 0;
}

/* Q10 : file circulaire du cours (une case toujours libre) */
typedef struct {
    int nb_elem_max;
    int indice_tete;
    int indice_queue;
    char *tab;
} File;

int EstVide(File F) { return (F.indice_queue + 1) % F.nb_elem_max == F.indice_tete; }
int EstPleine(File F) { return (F.indice_queue + 2) % F.nb_elem_max == F.indice_tete; }
int Enfiler(File *pF, char x) {
    if (EstPleine(*pF)) return 1;
    pF->indice_queue = (pF->indice_queue + 1) % pF->nb_elem_max;
    pF->tab[pF->indice_queue] = x;
    return 0;
}
int Defiler(File *pF, char *x) {
    if (EstVide(*pF)) return 1;
    *x = pF->tab[pF->indice_tete];
    pF->indice_tete = (pF->indice_tete + 1) % pF->nb_elem_max;
    return 0;
}
void etat(const char *op, int r, File F) {
    printf("%-10s -> %d  tete=%d queue=%d  [", op, r, F.indice_tete, F.indice_queue);
    for (int i = 0; i < F.nb_elem_max; i++)
        printf(" %c", F.tab[i]);
    printf(" ]\n");
}

int main(void) {
    printf("Q4 : ");
    TypeCellule *L = NULL;
    L = insererTete(L, 4);
    L = insererTete(L, 9);
    L = insererTete(L, 2);
    L = insererTete(L, 6);
    afficher(L);
    liberer(&L);

    CelluleD c[3] = {{1, NULL, &c[1]}, {2, &c[0], &c[2]}, {3, &c[1], NULL}};
    CelluleD seul = {7, NULL, NULL};
    printf("Q6 a) ");
    afficherAllerRetour(c);
    printf("\nQ6 b) ");
    afficherAllerRetour(&seul);
    printf("\nQ6 c) ");
    afficherAllerRetour(NULL);
    printf("(rien)\n");

    Pile P = PileInitialiser(2);
    if (P.tab == NULL) return 1;
    int r1 = Empiler(&P, 10), r2 = Empiler(&P, 20), r3 = Empiler(&P, 30);
    printf("Q9 a) Empiler : %d %d %d, nb_elem = %d\n", r1, r2, r3, P.nb_elem);
    TypeDonnee x;
    Depiler(&P, &x);
    Depiler(&P, &x); /* x = 10, la pile est vide */
    int r4 = Depiler(&P, &x);
    printf("      Depiler sur pile vide : %d, x = %d (inchange)\n", r4, x);
    free(P.tab);

    char cases[5] = {'.', '.', '.', '.', '.'};
    File F = {5, 0, 4, cases};
    char y;
    printf("Q10 :\n");
    etat("Enfiler A", Enfiler(&F, 'A'), F);
    etat("Enfiler B", Enfiler(&F, 'B'), F);
    etat("Enfiler C", Enfiler(&F, 'C'), F);
    int r = Defiler(&F, &y);
    printf("(defile %c) ", y);
    etat("Defiler", r, F);
    etat("Enfiler D", Enfiler(&F, 'D'), F);
    etat("Enfiler E", Enfiler(&F, 'E'), F);
    etat("Enfiler F", Enfiler(&F, 'F'), F);
    return 0;
}
