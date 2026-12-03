#include <stdio.h>

int main(void)
{
    long long n, inverse = 0;
    int negatif;

    printf("Entier : ");
    if (scanf("%lld", &n) != 1) {
        printf("Saisie invalide.\n");
        return 1;
    }
    negatif = n < 0;
    if (negatif)
        n = -n;
    while (n > 0) {
        inverse = inverse * 10 + n % 10;   /* on ajoute le dernier chiffre à droite */
        n /= 10;
    }
    printf("Inversé : %s%lld\n", negatif ? "-" : "", inverse);
    return 0;
}
