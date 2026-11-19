#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Pile dynamique : la tête de la liste est le sommet. Empiler = insérer en tête. */
typedef struct Element {
    char info[16];
    struct Element *suiv;
} Element;
typedef Element *Pile;

int empiler(Pile *tete, const char *valeur) {
    Element *p = malloc(sizeof *p);
    if (p == NULL)
        return 0;
    snprintf(p->info, sizeof p->info, "%s", valeur);
    p->suiv = *tete; /* d'abord le chaînage, puis la tête : l'ordre compte */
    *tete = p;
    return 1;
}

/* Dépiler = supprimer en tête ; retourne 0 si la pile est vide. */
int depiler(Pile *tete, char *x) {
    if (*tete == NULL)
        return 0;
    Element *p = *tete;
    snprintf(x, 16, "%s", p->info);
    *tete = p->suiv;
    free(p);
    return 1;
}
int pile_vide(Pile tete) { return tete == NULL; }

/* File dynamique : pointeurs de tête (sortie) et de queue (entrée). */
typedef struct {
    Element *tete, *queue;
} File;

int enfiler(File *f, const char *valeur) {
    Element *p = malloc(sizeof *p);
    if (p == NULL)
        return 0;
    snprintf(p->info, sizeof p->info, "%s", valeur);
    p->suiv = NULL;
    if (f->queue == NULL) /* file vide : le nouvel élément est à la fois tête et queue */
        f->tete = p;
    else
        f->queue->suiv = p;
    f->queue = p;
    return 1;
}

int defiler(File *f, char *x) {
    if (f->tete == NULL)
        return 0;
    Element *p = f->tete;
    snprintf(x, 16, "%s", p->info);
    f->tete = p->suiv;
    if (f->tete == NULL)
        f->queue = NULL; /* la file devient vide : la queue ne doit pas pendre */
    free(p);
    return 1;
}

int main(void) {
    Pile p = NULL;
    char x[16];
    empiler(&p, "premiere");
    empiler(&p, "pile");
    empiler(&p, "voici");
    printf("pile : ");
    while (depiler(&p, x))
        printf("%s ", x); /* voici pile premiere : LIFO */
    printf("| vide : %d\n", pile_vide(p));

    File f = {NULL, NULL};
    enfiler(&f, "client1");
    enfiler(&f, "client2");
    enfiler(&f, "client3");
    printf("file : ");
    while (defiler(&f, x))
        printf("%s ", x); /* client1 client2 client3 : FIFO */
    printf("| queue nulle : %d\n", f.queue == NULL);
    return 0;
}
