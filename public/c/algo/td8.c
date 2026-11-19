#include <stdio.h>
#include <string.h>

#define MAX 64

/* Pile statique : tableau et plafond. */
typedef struct {
    int t[MAX];
    int plafond;
} Pile;
void init_pile(Pile *p) { p->plafond = 0; }
int pile_vide(const Pile *p) { return p->plafond == 0; }
int pile_pleine(const Pile *p) { return p->plafond == MAX; }
void empiler(Pile *p, int x) {
    if (!pile_pleine(p))
        p->t[p->plafond++] = x;
}
int depiler(Pile *p) { return p->t[--p->plafond]; } /* précondition : pile non vide */
int sommet(const Pile *p) { return p->t[p->plafond - 1]; }

/* File statique circulaire. */
typedef struct {
    int t[MAX];
    int tete, nb;
} File;
void init_file(File *f) { f->tete = f->nb = 0; }
int file_vide(const File *f) { return f->nb == 0; }
void enfiler(File *f, int x) {
    if (f->nb < MAX) {
        f->t[(f->tete + f->nb) % MAX] = x;
        f->nb++;
    }
}
int defiler(File *f) {
    int x = f->t[f->tete];
    f->tete = (f->tete + 1) % MAX;
    f->nb--;
    return x;
}

/* Ex. 1 : chaîne de la forme S * S inversée, avec une pile (S ne contient pas '*'). */
int forme_s_etoile_sr(const char *ch) {
    Pile p;
    init_pile(&p);
    const char *c = ch;
    while (*c != '\0' && *c != '*')
        empiler(&p, *c++);
    if (*c != '*')
        return 0; /* pas de marqueur */
    for (c++; *c != '\0'; c++) {
        if (pile_vide(&p) || depiler(&p) != *c)
            return 0;
    }
    return pile_vide(&p); /* toute la pile doit avoir été consommée */
}

/* Ex. 2 : déplacer P1 vers P2 avec les pairs sous les impairs (pile intermédiaire). */
void pairs_sous_impairs(Pile *p1, Pile *p2) {
    Pile inter;
    init_pile(&inter);
    while (!pile_vide(p1)) {
        int x = depiler(p1);
        if (x % 2 == 0)
            empiler(p2, x); /* les pairs vont d'abord au fond de P2 */
        else
            empiler(&inter, x); /* les impairs attendent */
    }
    while (!pile_vide(&inter))
        empiler(p2, depiler(&inter));
}

/* Ex. 3 : palindrome avec une pile et une file. */
int palindrome(const char *mot) {
    Pile p;
    File f;
    init_pile(&p);
    init_file(&f);
    for (const char *c = mot; *c != '\0'; c++) {
        empiler(&p, *c);
        enfiler(&f, *c);
    }
    while (!pile_vide(&p))
        if (depiler(&p) != defiler(&f)) /* pile : lecture à l'envers ; file : à l'endroit */
            return 0;
    return 1;
}

/* Ex. 4 : inverser une file avec une pile (seules les primitives sont utilisées). */
void inverser(File *f) {
    Pile p;
    init_pile(&p);
    while (!file_vide(f))
        empiler(&p, defiler(f));
    while (!pile_vide(&p))
        enfiler(f, depiler(&p));
}

int main(void) {
    printf("%d %d %d %d\n", forme_s_etoile_sr("ab2c*c2ba"), forme_s_etoile_sr("ab*ba"), forme_s_etoile_sr("ab*b"), forme_s_etoile_sr("abba"));

    Pile p1, p2;
    init_pile(&p1);
    init_pile(&p2);
    int v[] = {1, 2, 3, 4, 5, 6};
    for (int i = 0; i < 6; i++)
        empiler(&p1, v[i]);
    pairs_sous_impairs(&p1, &p2);
    for (int i = 0; i < p2.plafond; i++)
        printf("%d ", p2.t[i]); /* du fond vers le sommet */
    printf("\n");

    printf("palindromes : %d %d %d %d\n", palindrome("RADAR"), palindrome("ELLE"), palindrome("1991"), palindrome("ABC"));

    File f;
    init_file(&f);
    for (int i = 1; i <= 4; i++)
        enfiler(&f, i);
    inverser(&f);
    while (!file_vide(&f))
        printf("%d ", defiler(&f));
    printf("\n");
    return 0;
}
