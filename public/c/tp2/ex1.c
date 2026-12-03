#include <stdio.h>

/* Fusion de deux fichiers triés : un seul parcours de chacun. */
int main(void)
{
    FILE *f1 = fopen("f1.dat", "r");
    FILE *f2 = fopen("f2.dat", "r");
    FILE *out = fopen("fusion.dat", "w");
    if (f1 == NULL || f2 == NULL || out == NULL) {
        perror("ouverture");
        if (f1) fclose(f1);
        if (f2) fclose(f2);
        if (out) fclose(out);
        return 1;
    }

    int a = fgetc(f1), b = fgetc(f2);
    while (a != EOF && b != EOF) {
        if (a <= b) { fputc(a, out); a = fgetc(f1); }
        else        { fputc(b, out); b = fgetc(f2); }
    }
    /* un seul des deux fichiers n'est pas épuisé */
    for (; a != EOF; a = fgetc(f1)) fputc(a, out);
    for (; b != EOF; b = fgetc(f2)) fputc(b, out);

    fclose(f1);
    fclose(f2);
    fclose(out);
    return 0;
}
