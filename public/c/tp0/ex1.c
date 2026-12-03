#include <stdio.h>

int main(void)
{
    char c;

    printf("Caractère : ");
    if (scanf(" %c", &c) != 1) {
        printf("Saisie invalide.\n");
        return 1;
    }
    /* conversion en unsigned char : pas de valeur négative pour un caractère accentué */
    printf("'%c' : décimal %d, octal %o, hexadécimal %X\n",
           c, (unsigned char)c, (unsigned char)c, (unsigned char)c);
    return 0;
}
