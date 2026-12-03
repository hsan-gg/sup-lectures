#include <stdio.h>

int main(void)
{
    int x, somme = 0, max = 0, nb = 0;

    printf("Entiers positifs (0 pour finir) : ");
    for (;;) {
        if (scanf("%d", &x) != 1) {
            printf("Saisie invalide.\n");
            return 1;
        }
        if (x == 0)
            break;
        if (x < 0 || x > 100)   /* entrée négligée */
            continue;
        somme += x;
        if (nb == 0 || x > max)
            max = x;
        nb++;
    }
    if (nb == 0)
        printf("Aucune valeur retenue.\n");
    else
        printf("%d valeurs retenues : somme = %d, max = %d\n", nb, somme, max);
    return 0;
}
