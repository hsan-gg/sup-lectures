#include <stdio.h>

int main(void)
{
    int n;
    unsigned long long f = 1;

    printf("n : ");
    if (scanf("%d", &n) != 1 || n < 0 || n > 20) {   /* 21! dépasse 64 bits */
        printf("n doit être compris entre 0 et 20.\n");
        return 1;
    }
    for (int i = 2; i <= n; i++)
        f *= i;
    printf("%d! = %llu\n", n, f);
    return 0;
}
