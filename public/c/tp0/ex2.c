#include <stdio.h>

int main(void)
{
    int a, b;

    printf("Deux entiers : ");
    if (scanf("%d %d", &a, &b) != 2) {
        printf("Saisie invalide.\n");
        return 1;
    }
    printf("%d + %d = %d\n", a, b, a + b);
    printf("%d - %d = %d\n", a, b, a - b);
    printf("%d * %d = %d\n", a, b, a * b);
    if (b == 0)
        printf("Quotient impossible : division par zéro.\n");
    else
        printf("%d / %d = %d (reste %d), soit %.4f en réel\n",
               a, b, a / b, a % b, (double)a / b);
    return 0;
}
