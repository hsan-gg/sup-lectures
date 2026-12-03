#include <stdio.h>

static unsigned long long factoriel(int n)
{
    return n <= 1 ? 1ULL : n * factoriel(n - 1);
}

int main(void)
{
    int n;

    printf("n : ");
    if (scanf("%d", &n) != 1 || n < 0 || n > 20) {
        printf("n doit être compris entre 0 et 20.\n");
        return 1;
    }
    printf("%d! = %llu\n", n, factoriel(n));
    return 0;
}
