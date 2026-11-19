#include <stdio.h>

/* Exercice 3 : 1000 d déposés au début de chaque année, 10 % d'intérêt composé, 20 ans. */
void placement(void) {
    double solde = 0, total_depots = 0;
    printf("Annee total_depot interet solde_total\n");
    for (int annee = 1; annee <= 20; annee++) {
        solde += 1000; /* dépôt en début d'année */
        total_depots += 1000;
        double interet = solde * 0.10;
        solde += interet;
        printf("%5d %11.0f %7.3f %11.3f\n", annee, total_depots, interet, solde);
    }
}

/* Exercice 2 : lire un nombre > 0 (boucle de contrôle), trois formes. */
double lire_positif(const double *saisies, int nb) {
    int i = 0;
    double x;
    do { /* répéter ... jusqu'à */
        x = saisies[i++];
    } while (x <= 0 && i < nb);
    return x;
}

/* TANTQUE simulé avec REPETER : on protège le corps par un si. */
int somme_tantque_avec_repeter(int n) {
    int s = 0, i = 1;
    if (i <= n) {
        do {
            s += i;
            i++;
        } while (i <= n);
    }
    return s;
}

/* REPETER simulé avec TANTQUE : le corps est écrit une fois avant la boucle. */
int somme_repeter_avec_tantque(int n) {
    int s = 0, i = 1;
    s += i; /* premier passage obligatoire */
    i++;
    while (i <= n) {
        s += i;
        i++;
    }
    return s;
}

int main(void) {
    placement();
    double essais[] = {-3, 0, 4.5};
    printf("lire_positif -> %g\n", lire_positif(essais, 3));
    printf("somme 1..5 : %d %d\n", somme_tantque_avec_repeter(5), somme_repeter_avec_tantque(5));
    return 0;
}
