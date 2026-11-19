#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct Cellule {
    char m[31];
    int occ;
    struct Cellule *next;
} Cellule;

/* Question 2 : copier f dans g sans deux espaces consécutifs. */
void supp_espaces_superflus(FILE *f, FILE *g) {
    int c, precedent_espace = 0;
    while ((c = fgetc(f)) != EOF) {
        if (c == ' ') {
            if (!precedent_espace)
                fputc(c, g);
            precedent_espace = 1;
        } else {
            fputc(c, g);
            precedent_espace = 0;
        }
    }
}

/* Question 3 : recherche récursive d'un mot dans une liste quelconque. */
int cherche_mot(const Cellule *l, const char *m) {
    if (l == NULL)
        return 0;
    return strcmp(l->m, m) == 0 || cherche_mot(l->next, m);
}

/* Question 4 : insertion triée (ordre lexicographique croissant), occ à 1 ou incrémenté. */
void insere_mot(Cellule **l, const char *m) {
    Cellule **p = l;
    while (*p != NULL && strcmp((*p)->m, m) < 0)
        p = &(*p)->next;
    if (*p != NULL && strcmp((*p)->m, m) == 0) {
        (*p)->occ++;
        return;
    }
    Cellule *n = malloc(sizeof *n);
    if (n == NULL)
        exit(EXIT_FAILURE);
    strncpy(n->m, m, 30);
    n->m[30] = '\0';
    n->occ = 1;
    n->next = *p;
    *p = n;
}

int main(void) {
    const char *texte = "bonjour tout le monde cet exemple est le meilleur exemple du monde";
    char copie[128];
    strcpy(copie, texte);
    Cellule *tete = NULL;
    for (char *mot = strtok(copie, " "); mot != NULL; mot = strtok(NULL, " "))
        insere_mot(&tete, mot);
    for (Cellule *p = tete; p != NULL; p = p->next)
        printf("(%s, %d) ", p->m, p->occ);
    printf("\ncherche(monde) = %d, cherche(zebre) = %d\n", cherche_mot(tete, "monde"), cherche_mot(tete, "zebre"));

    FILE *f = fopen("/tmp/ds16_in.txt", "w");
    fputs("a  b   c d", f);
    fclose(f);
    f = fopen("/tmp/ds16_in.txt", "r");
    FILE *g = fopen("/tmp/ds16_out.txt", "w");
    supp_espaces_superflus(f, g);
    fclose(f);
    fclose(g);
    g = fopen("/tmp/ds16_out.txt", "r");
    char buf[32];
    fgets(buf, sizeof buf, g);
    printf("[%s]\n", buf);
    fclose(g);
    while (tete != NULL) {
        Cellule *s = tete->next;
        free(tete);
        tete = s;
    }
    return 0;
}
