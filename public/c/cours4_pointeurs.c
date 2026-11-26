#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    char *nom;  /* champ pointeur : la chaine est ailleurs en memoire */
    int telephone;
    char *email;
} Etudiant;

/* copie une chaine sur le tas (taille exacte, +1 pour le '\0') */
char *dupliquer(const char *s) {
    char *copie = malloc(strlen(s) + 1);
    if (copie != NULL)
        strcpy(copie, s);
    return copie;
}

void liberer_repertoire(Etudiant *rep, int n) {
    for (int i = 0; i < n; i++) {
        free(rep[i].nom);   /* d'abord les champs alloues... */
        free(rep[i].email);
    }
    free(rep);              /* ...puis le tableau de structures */
}

int main(void) {
    /* 1. champ pointeur vers un entier alloue (version 2 de pointeurs1.c) */
    struct {
        char *nom;
        int *telephone;
    } c;
    c.nom = "ahmed"; /* pointe vers une chaine constante : ne pas la modifier */
    c.telephone = malloc(sizeof *c.telephone);
    if (c.telephone == NULL)
        return 1;
    *c.telephone = 55224466;
    printf("Nom: %s, telephone: %d\n", c.nom, *c.telephone);
    free(c.telephone);

    /* 2. pointeur vers une structure : . pour la variable, -> pour le pointeur */
    Etudiant e;
    Etudiant *p = &e;
    p->nom = "ahmed";
    p->telephone = 55224466;
    p->email = "ahmed@supcom.tn";
    printf("(*p).nom = %s, p->telephone = %d, e.email = %s\n",
           (*p).nom, p->telephone, e.email);

    /* 3. tableau dynamique de structures (pointeurstab.c, avec liberation) */
    const char *noms[] = {"ahmed", "salma", "youssef"};
    const int tels[] = {55224466, 22113344, 98765432};
    int n = 3;
    Etudiant *rep = malloc((size_t)n * sizeof *rep);
    if (rep == NULL)
        return 1;
    for (int i = 0; i < n; i++) {
        char email[50];
        snprintf(email, sizeof email, "%s@supcom.tn", noms[i]);
        (rep + i)->nom = dupliquer(noms[i]); /* (rep + i)->nom == rep[i].nom */
        rep[i].telephone = tels[i];
        rep[i].email = dupliquer(email);
        if (rep[i].nom == NULL || rep[i].email == NULL) {
            liberer_repertoire(rep, i + 1); /* free(NULL) est sans effet */
            return 1;
        }
    }
    for (int i = 0; i < n; i++)
        printf("%d. %s | %d | %s\n", i + 1, (rep + i)->nom, (rep + i)->telephone,
               rep[i].email);
    liberer_repertoire(rep, n);
    return 0;
}
