#include <stdio.h>

int fact(int n) { return n == 0 ? 1 : n * fact(n - 1); }

int somme_it(int n) {
    int s = 0;
    for (int i = 1; i <= n; i++)
        s += i;
    return s;
}
int somme_rec(int n) { return n == 0 ? 0 : n + somme_rec(n - 1); }
int somme_rec2(int n, int i) { return i > n ? 0 : i + somme_rec2(n, i + 1); }

/* Récursivité directe, puis croisée. */
int parite(int n) {
    if (n == 0)
        return 1;
    if (n == 1)
        return 0;
    return parite(n - 2);
}
int est_impair(int n);
int est_pair(int n) { return n == 0 ? 1 : est_impair(n - 1); }
int est_impair(int n) { return n == 0 ? 0 : est_pair(n - 1); }

/* Fibonacci du cours : U1 = 0, U2 = 1. */
int fibo_it(int n) {
    int u1 = 0, u2 = 1, f = 0;
    if (n == 1)
        return 0;
    if (n == 2)
        return 1;
    for (int i = 3; i <= n; i++) {
        f = u1 + u2;
        u1 = u2;
        u2 = f;
    }
    return f;
}
int fibo_rec(int n) { return n == 1 ? 0 : n == 2 ? 1 : fibo_rec(n - 1) + fibo_rec(n - 2); }

/* Récursivité imbriquée. */
int ackermann(int m, int n) {
    if (m == 0)
        return n + 1;
    if (n == 0)
        return ackermann(m - 1, 1);
    return ackermann(m - 1, ackermann(m, n - 1));
}

int main(void) {
    printf("fact(5) = %d\n", fact(5));
    printf("somme(10) = %d %d %d\n", somme_it(10), somme_rec(10), somme_rec2(10, 1));
    printf("parite(7) = %d, est_pair(10) = %d, est_impair(10) = %d\n", parite(7), est_pair(10), est_impair(10));
    printf("fibo(10) = %d %d\n", fibo_it(10), fibo_rec(10));
    printf("ackermann(2, 3) = %d\n", ackermann(2, 3));
    return 0;
}
