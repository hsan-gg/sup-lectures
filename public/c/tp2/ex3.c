#include <stdio.h>

int main(void)
{
    FILE *f = fopen("nombre.txt", "r");
    if (f == NULL) { perror("nombre.txt"); return 1; }

    double x, somme = 0;
    int n = 0;
    while (fscanf(f, "%lf", &x) == 1) { somme += x; n++; }
    fclose(f);

    if (n == 0) { printf("Aucun nombre dans le fichier\n"); return 1; }
    printf("%d nombres, moyenne = %g\n", n, somme / n);
    return 0;
}
