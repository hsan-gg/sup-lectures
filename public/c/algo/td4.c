#include <stdio.h>
#include <string.h>

/* Exercice 1 : entreprises. Le ratio est un champ calculé. */
#define NMAX 50
typedef struct {
    int code;
    int nb_emp;
    double ca;
    double ratio;
} Entreprise;

void calculer_ratio(Entreprise *e) { e->ratio = e->ca / e->nb_emp; }

double ratio_moyen(const Entreprise t[], int n) {
    double s = 0;
    for (int i = 0; i < n; i++)
        s += t[i].ratio;
    return s / n;
}

void afficher_sup_moyenne(const Entreprise t[], int n) {
    double m = ratio_moyen(t, n);
    for (int i = 0; i < n; i++)
        if (t[i].ratio > m)
            printf("%d ", t[i].code);
    printf("(ratio moyen %.2f)\n", m);
}

/* Exercice 2 : sondage. Chaque personne a un avis par chaîne (F, D ou S). */
typedef struct {
    char tv1, tv2;
} Reponse;

void pourcentages(const Reponse r[], int n, char chaine) {
    int f = 0, d = 0, s = 0;
    for (int i = 0; i < n; i++) {
        char a = chaine == 1 ? r[i].tv1 : r[i].tv2;
        if (a == 'F')
            f++;
        else if (a == 'D')
            d++;
        else
            s++;
    }
    printf("TV%d : favorable %.1f %%, defavorable %.1f %%, sans opinion %.1f %%\n", chaine, 100.0 * f / n,
           100.0 * d / n, 100.0 * s / n);
}

/* Exercice 3 : éleveurs de moutons. */
typedef struct {
    char cin[9];
    int brebis, beliers, agneaux;
} Eleveur;

int total(const Eleveur *e) { return e->brebis + e->beliers + e->agneaux; }

int main(void) {
    Entreprise t[NMAX] = {{1, 10, 1000, 0}, {2, 5, 1000, 0}, {3, 20, 1000, 0}};
    for (int i = 0; i < 3; i++)
        calculer_ratio(&t[i]);
    afficher_sup_moyenne(t, 3); /* ratios 100, 200, 50 : moyenne 116,67 -> entreprise 2 */

    Reponse r[4] = {{'F', 'D'}, {'F', 'S'}, {'D', 'D'}, {'S', 'F'}};
    pourcentages(r, 4, 1);
    pourcentages(r, 4, 2);

    Eleveur e[3] = {{"01234567", 10, 2, 8}, {"76543210", 30, 5, 15}, {"11112222", 4, 1, 0}};
    double somme = 0;
    int imax = 0;
    for (int i = 0; i < 3; i++) {
        int tot = total(&e[i]);
        printf("%s : %d animaux, %.1f %% d'agneaux\n", e[i].cin, tot, 100.0 * e[i].agneaux / tot);
        somme += tot;
        if (tot > total(&e[imax]))
            imax = i;
    }
    printf("moyenne = %.2f, plus grand troupeau : %s (%d)\n", somme / 3, e[imax].cin, total(&e[imax]));
    return 0;
}
