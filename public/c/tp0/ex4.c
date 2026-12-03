#include <stdio.h>

int main(void)
{
    int h, m, s;

    printf("Heure, minute, seconde : ");
    if (scanf("%d %d %d", &h, &m, &s) != 3 || h < 0 || m < 0 || m > 59 || s < 0 || s > 59) {
        printf("Saisie invalide.\n");
        return 1;
    }
    printf("%d h %d min %d s = %d secondes\n", h, m, s, h * 3600 + m * 60 + s);
    return 0;
}
