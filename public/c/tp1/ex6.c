#include <stdio.h>
#include <string.h>

int main(void)
{
    char texte[256], c;
    int nb = 0, premier = -1;

    printf("Chaîne : ");
    if (scanf(" %255[^\n]", texte) != 1)
        return 1;
    printf("Caractère cherché : ");
    if (scanf(" %c", &c) != 1)
        return 1;
    for (size_t i = 0; texte[i] != '\0'; i++)
        if (texte[i] == c) {
            if (nb == 0)
                premier = (int)i;
            nb++;
        }
    if (nb == 0)
        printf("'%c' n'apparaît pas.\n", c);
    else
        printf("'%c' apparaît %d fois, première fois à l'indice %d.\n", c, nb, premier);
    return 0;
}
