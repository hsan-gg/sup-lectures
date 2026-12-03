#include <stdio.h>

int main(void)
{
    FILE *f = fopen("nombres.txt", "w");
    if (f == NULL) { perror("nombres.txt"); return 1; }
    fprintf(f, "10 20 30\n");
    fclose(f);

    int x, lus = 0;
    f = fopen("nombres.txt", "r");
    if (f == NULL) { perror("nombres.txt"); return 1; }
    while (!feof(f)) {              /* piège : feof n'est vrai qu'après une lecture ratée */
        fscanf(f, "%d", &x);
        printf("while(!feof) : x = %d\n", x);
        lus++;
    }
    fclose(f);
    printf("%d tours pour 3 nombres\n", lus);

    f = fopen("nombres.txt", "r");
    if (f == NULL) { perror("nombres.txt"); return 1; }
    lus = 0;
    while (fscanf(f, "%d", &x) == 1) lus++;   /* bonne forme : tester la valeur de retour */
    fclose(f);
    printf("%d tours avec le test de fscanf\n", lus);
    return 0;
}
