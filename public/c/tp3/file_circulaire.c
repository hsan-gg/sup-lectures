/* TP3, partie B : la salle d'attente a places limitees (file circulaire) */
#include <assert.h>
#include <stdio.h>
#include <stdlib.h>

typedef int TypeDonnee;

typedef struct {
    int nb_elem_max;
    int indice_tete;
    int indice_queue;
    TypeDonnee *tab;
} File;

/* Convention de la section 3 : une case reste libre, nb_elem_max = capacite + 1.
   File vide  : indice_queue + 1 == indice_tete (modulo nb_elem_max)
   File pleine: indice_queue + 2 == indice_tete (modulo nb_elem_max) */

static File sansTableau(void) {
    File F = {0, 0, -1, NULL};
    return F;
}

/* ---- A ecrire ---- */
File Initialiser(int capacite) {
    if (capacite <= 0) return sansTableau();
    File F;
    F.nb_elem_max = capacite + 1;
    F.indice_tete = 0;
    F.indice_queue = F.nb_elem_max - 1; /* queue juste avant la tete : file vide */
    F.tab = malloc((size_t)F.nb_elem_max * sizeof(TypeDonnee));
    if (F.tab == NULL) return sansTableau();
    return F;
}

int EstVide(File F) {
    if (F.nb_elem_max == 0) return 1; /* sans tableau : evite le modulo par 0 */
    return (F.indice_queue + 1) % F.nb_elem_max == F.indice_tete;
}

int EstPleine(File F) {
    if (F.nb_elem_max == 0) return 1;
    return (F.indice_queue + 2) % F.nb_elem_max == F.indice_tete;
}

int AccederTete(File F, TypeDonnee *x) {
    if (EstVide(F)) return 1;
    *x = F.tab[F.indice_tete];
    return 0;
}

int TailleFile(File F) {
    if (F.nb_elem_max == 0) return 0;
    /* + nb_elem_max : la queue peut etre "derriere" la tete apres un tour */
    return (F.indice_queue - F.indice_tete + 1 + F.nb_elem_max) % F.nb_elem_max;
}

void Detruire(File *pF) {
    free(pF->tab);
    *pF = sansTableau();
}

/* ---- Fournies (cours p. 22) ---- */
int Enfiler(File *pF, TypeDonnee x) {
    if (EstPleine(*pF)) return 1;
    pF->indice_queue = (pF->indice_queue + 1) % pF->nb_elem_max;
    pF->tab[pF->indice_queue] = x;
    return 0;
}

int Defiler(File *pF, TypeDonnee *x) {
    if (EstVide(*pF)) return 1;
    *x = pF->tab[pF->indice_tete];
    pF->indice_tete = (pF->indice_tete + 1) % pF->nb_elem_max;
    return 0;
}

int main(void) {
    File F = Initialiser(3);
    TypeDonnee x;
    assert(F.tab != NULL && F.nb_elem_max == 4);
    assert(EstVide(F) && TailleFile(F) == 0 && AccederTete(F, &x) == 1);
    for (int i = 1; i <= 3; i++)
        assert(Enfiler(&F, i) == 0);
    assert(EstPleine(F) && Enfiler(&F, 4) == 1 && TailleFile(F) == 3);
    printf("Initialiser(3) + Enfiler 1, 2, 3 : pleine, 4e Enfiler -> 1, TailleFile = %d\n",
           TailleFile(F));
    assert(Defiler(&F, &x) == 0 && x == 1);
    assert(Enfiler(&F, 4) == 0);                 /* la place liberee est reutilisee */
    assert(AccederTete(F, &x) == 0 && x == 2);
    for (int tour = 0; tour < 10; tour++) {       /* plusieurs tours de l'anneau */
        assert(Defiler(&F, &x) == 0 && Enfiler(&F, x) == 0 && TailleFile(F) == 3);
    }
    AccederTete(F, &x);
    printf("Apres Defiler + Enfiler 4 et 10 tours : tete = %d, taille = %d\n", x, TailleFile(F));
    Detruire(&F);
    assert(F.tab == NULL && EstVide(F) && EstPleine(F));

    File G = Initialiser(0);                      /* salle sans tableau */
    assert(G.tab == NULL && EstVide(G) && EstPleine(G));
    assert(Enfiler(&G, 1) == 1 && Defiler(&G, &x) == 1 && TailleFile(G) == 0);
    printf("Initialiser(0) : vide et pleine, Enfiler/Defiler -> 1\nTous les tests passent.\n");
    return 0;
}
