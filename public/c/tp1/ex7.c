#include <stdio.h>

int main(void)
{
    char ligne[100], op;
    double a, b;

    for (;;) {
        printf("Calcul (ex. 6 / 3), f pour finir : ");
        if (fgets(ligne, sizeof ligne, stdin) == NULL || ligne[0] == 'f')
            break;
        if (sscanf(ligne, "%lf %c %lf", &a, &op, &b) != 3) {
            printf("Erreur : saisie invalide.\n");
            continue;
        }
        switch (op) {
        case '+': printf("%g + %g = %g\n", a, b, a + b); break;
        case '-': printf("%g - %g = %g\n", a, b, a - b); break;
        case '*': printf("%g * %g = %g\n", a, b, a * b); break;
        case '/':
            if (b == 0)
                printf("Erreur : division par zéro.\n");
            else
                printf("%g / %g = %g\n", a, b, a / b);
            break;
        default:
            printf("Erreur : opération '%c' inconnue.\n", op);
        }
    }
    printf("Fin.\n");
    return 0;
}
