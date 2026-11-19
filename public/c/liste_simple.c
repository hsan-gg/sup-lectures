#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct Element {
    char info[32];
    struct Element *suiv;
} Element;
typedef Element *Liste;

/* Insertion en tête : la tête change, d'où le passage par adresse. */
int inserer_tete(Liste *tete, const char *valeur) {
    Element *p = malloc(sizeof *p);
    if (p == NULL)
        return 0;
    strncpy(p->info, valeur, sizeof p->info - 1);
    p->info[sizeof p->info - 1] = '\0';
    p->suiv = *tete;
    *tete = p;
    return 1;
}

/* Insertion en queue : il faut parcourir la liste jusqu'au dernier maillon. */
int inserer_queue(Liste *tete, const char *valeur) {
    Element *p = malloc(sizeof *p);
    if (p == NULL)
        return 0;
    strncpy(p->info, valeur, sizeof p->info - 1);
    p->info[sizeof p->info - 1] = '\0';
    p->suiv = NULL;
    if (*tete == NULL) {
        *tete = p;
    } else {
        Element *q = *tete;
        while (q->suiv != NULL)
            q = q->suiv;
        q->suiv = p;
    }
    return 1;
}

/* Le pointeur auxiliaire p évite de perdre la tête. */
void afficher(Liste tete) {
    for (Element *p = tete; p != NULL; p = p->suiv)
        printf("%s -> ", p->info);
    printf("NIL\n");
}

Element *rechercher(Liste tete, const char *valeur) {
    Element *p = tete;
    while (p != NULL && strcmp(p->info, valeur) != 0)
        p = p->suiv;
    return p;
}

void supprimer_premier(Liste *tete) {
    if (*tete == NULL)
        return;
    Element *p = *tete;
    *tete = p->suiv;
    free(p);
}

/* Retourne 1 si un élément a été supprimé. */
int supprimer_valeur(Liste *tete, const char *valeur) {
    Element *prec = NULL, *p = *tete;
    while (p != NULL && strcmp(p->info, valeur) != 0) {
        prec = p;
        p = p->suiv;
    }
    if (p == NULL)
        return 0;
    if (prec == NULL)
        *tete = p->suiv; /* suppression du premier maillon */
    else
        prec->suiv = p->suiv;
    free(p);
    return 1;
}

void liberer(Liste *tete) {
    while (*tete != NULL)
        supprimer_premier(tete);
}

int main(void) {
    Liste tete = NULL;
    inserer_tete(&tete, "a");
    inserer_tete(&tete, "b");
    inserer_tete(&tete, "c");
    printf("Insertion en tete de a, b, c : ");
    afficher(tete);

    inserer_queue(&tete, "z");
    printf("Insertion en queue de z : ");
    afficher(tete);

    printf("rechercher(\"b\") : %s\n", rechercher(tete, "b") ? "trouve" : "absent");
    printf("rechercher(\"x\") : %s\n", rechercher(tete, "x") ? "trouve" : "absent");

    supprimer_valeur(&tete, "b");
    printf("Suppression de b : ");
    afficher(tete);
    supprimer_valeur(&tete, "c");
    printf("Suppression de c (premier) : ");
    afficher(tete);
    printf("Suppression de x : %d\n", supprimer_valeur(&tete, "x"));

    supprimer_premier(&tete);
    supprimer_premier(&tete);
    supprimer_premier(&tete); /* liste vide : sans effet */
    printf("Liste vide : ");
    afficher(tete);
    liberer(&tete);
    return 0;
}
