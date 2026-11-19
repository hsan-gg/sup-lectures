#include <stdio.h>

int main(void) {
    int n;
    unsigned long long f = 1;

    printf("Entrer un entier N (0 a 20) : ");
    if (scanf("%d", &n) != 1 || n < 0 || n > 20) {
        printf("Erreur : N doit etre compris entre 0 et 20\n");
        return 1;
    }
    for (int i = 2; i <= n; i++)
        f *= i;
    printf("%d! = %llu\n", n, f);
    return 0;
}
