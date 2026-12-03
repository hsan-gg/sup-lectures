/* TP3, partie B : inverser les tickets et controler les remarques (pile par tableau) */
#include <assert.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef int TypeDonnee;

/* ---- Fournie (cours Piles/Files p. 8-12) ---- */
typedef struct {
    int nb_elem;
    int nb_elem_max;
    TypeDonnee *tab;
} Pile;

Pile Initialiser(int capacite) {
    Pile P;
    P.nb_elem = 0;
    P.nb_elem_max = capacite;
    P.tab = malloc(capacite * sizeof(TypeDonnee));
    return P;
}
int EstVide(Pile P) { return P.nb_elem == 0; }
int EstPleine(Pile P) { return P.nb_elem >= P.nb_elem_max; }
int Empiler(Pile *pP, TypeDonnee x) {
    if (EstPleine(*pP)) return 1;
    pP->tab[pP->nb_elem] = x;
    pP->nb_elem++;
    return 0;
}
int Depiler(Pile *pP, TypeDonnee *x) {
    if (EstVide(*pP)) return 1;
    *x = pP->tab[pP->nb_elem - 1];
    pP->nb_elem--;
    return 0;
}
void Detruire(Pile *pP) {
    free(pP->tab);
    pP->tab = NULL;
    pP->nb_elem = 0;
    pP->nb_elem_max = 0;
}

/* ---- 2. Relire les tickets a l'envers ---- */
int inverserAvecPile(TypeDonnee *t, int n) {
    if (n <= 0) return 0; /* rien a inverser (et evite malloc(0)) */
    Pile P = Initialiser(n);
    if (P.tab == NULL) return 1; /* t reste inchange */
    for (int i = 0; i < n; i++)
        Empiler(&P, t[i]); /* capacite n : ne peut pas echouer */
    for (int i = 0; i < n; i++)
        Depiler(&P, &t[i]);
    Detruire(&P);
    return 0;
}

/* ---- 3. Controler une remarque : (, [ et { bien refermes ---- */
int verifierParentheses(const char *s) {
    Pile P = Initialiser((int)strlen(s) + 1); /* au plus strlen(s) ouvrants empiles */
    if (P.tab == NULL) return -1;
    int ok = 1;
    for (; *s != '\0' && ok; s++) {
        TypeDonnee o;
        switch (*s) {
        case '(': case '[': case '{':
            Empiler(&P, *s);
            break;
        case ')': ok = Depiler(&P, &o) == 0 && o == '('; break;
        case ']': ok = Depiler(&P, &o) == 0 && o == '['; break;
        case '}': ok = Depiler(&P, &o) == 0 && o == '{'; break;
        default: break; /* autres caracteres ignores */
        }
    }
    ok = ok && EstVide(P); /* un ouvrant non referme est une erreur */
    Detruire(&P);
    return ok;
}

int main(void) {
    TypeDonnee t[] = {1, 2, 3, 4};
    assert(inverserAvecPile(t, 4) == 0);
    printf("inverserAvecPile : {%d,%d,%d,%d}\n", t[0], t[1], t[2], t[3]);
    assert(t[0] == 4 && t[1] == 3 && t[2] == 2 && t[3] == 1);
    assert(inverserAvecPile(t, 0) == 0);

    const char *s[] = {"(a+b)*[c-{d}]", "([)]", "(()", "())", ")(", "",
                       "retard (justifie [certificat])"};
    const int attendu[] = {1, 0, 0, 0, 0, 1, 1};
    for (int i = 0; i < 7; i++) {
        int r = verifierParentheses(s[i]);
        printf("%-32s %d\n", s[i][0] ? s[i] : "(chaine vide)", r);
        assert(r == attendu[i]);
    }
    printf("Tous les tests passent.\n");
    return 0;
}
