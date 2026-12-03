#include <stdio.h>
#include <ctype.h>

int main(void)
{
    char nom[256];
    printf("Nom du fichier : ");
    if (scanf("%255s", nom) != 1) return 1;

    FILE *f = fopen(nom, "r");
    if (f == NULL) { perror(nom); return 1; }

    int mots = 0, dansMot = 0, c;
    while ((c = fgetc(f)) != EOF) {
        if (isspace(c)) dansMot = 0;
        else if (!dansMot) { dansMot = 1; mots++; }   /* début d'un mot */
    }
    fclose(f);
    printf("%d mot(s)\n", mots);
    return 0;
}
