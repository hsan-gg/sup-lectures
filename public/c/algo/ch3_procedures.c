#include <stdio.h>

/* Passage par valeur : le paramètre formel est une copie (« donnée »). */
void p1(int a) {
    a = a * 2;
    printf("dans p1 : %d\n", a);
}

/* Passage par référence (« var », « résultat ») : on transmet l'adresse. */
void p2(int *a) {
    *a = *a * 2;
    printf("dans p2 : %d\n", *a);
}

double max2(double x, double y) { return x > y ? x : y; }

int global = 100; /* variable globale : visible partout, durée de vie = programme */

void portee(void) {
    int locale = 1; /* locale : créée à chaque appel */
    locale++;
    global++;
    printf("locale = %d, globale = %d\n", locale, global);
}

int main(void) {
    int n = 5;
    p1(n);
    printf("apres p1 : %d\n", n); /* 5 */
    p2(&n);
    printf("apres p2 : %d\n", n); /* 10 */
    printf("max = %g\n", max2(3.5, 2));
    portee();
    portee();
    return 0;
}
