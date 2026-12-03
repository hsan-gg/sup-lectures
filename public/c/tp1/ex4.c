#include <stdio.h>
#include <string.h>
#include <ctype.h>

/* Renvoie 1 si le mot se lit pareil dans les deux sens (majuscules et minuscules confondues). */
static int est_palindrome(const char *mot)
{
    size_t i = 0, j = strlen(mot);

    while (j > i + 1) {
        j--;
        if (toupper((unsigned char)mot[i]) != toupper((unsigned char)mot[j]))
            return 0;
        i++;
    }
    return 1;
}

int main(void)
{
    char mot[64];

    printf("Mot : ");
    if (scanf("%63s", mot) != 1)
        return 1;
    printf("%s %s un palindrome.\n", mot, est_palindrome(mot) ? "est" : "n'est pas");
    return 0;
}
