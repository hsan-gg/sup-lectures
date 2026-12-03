#include <stdio.h>

int main(void)
{
    double x, resultat = 1.0;
    int n;

    printf("x (réel) et n (entier) : ");
    if (scanf("%lf %d", &x, &n) != 2) {
        printf("Saisie invalide.\n");
        return 1;
    }
    if (x == 0.0 && n < 0) {
        printf("0 à une puissance négative n'est pas défini.\n");
        return 1;
    }
    for (int i = 0; i < (n < 0 ? -n : n); i++)
        resultat *= x;
    if (n < 0)
        resultat = 1.0 / resultat;
    printf("%g ^ %d = %g\n", x, n, resultat);
    return 0;
}
