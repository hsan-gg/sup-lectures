#include <stdio.h>

#define N 5
#define L 2
#define C 3

void inverser(int t[], int n) {
    for (int i = 0; i < n / 2; i++) {
        int tmp = t[i];
        t[i] = t[n - 1 - i];
        t[n - 1 - i] = tmp;
    }
}

void transposer(int a[L][C], int b[C][L]) {
    for (int i = 0; i < L; i++)
        for (int j = 0; j < C; j++)
            b[j][i] = a[i][j];
}

void ne_modifie_pas(int x) {
    x = 99; /* travaille sur une copie */
    printf("dans la fonction : x = %d\n", x);
}

int main(void) {
    int t[N] = {1, 2, 3, 4, 5};
    int a[L][C] = {{1, 2, 3}, {4, 5, 6}};
    int b[C][L];
    int x = 10;

    inverser(t, N);
    for (int i = 0; i < N; i++)
        printf("%d ", t[i]);
    printf("\n");

    transposer(a, b);
    for (int i = 0; i < C; i++) {
        for (int j = 0; j < L; j++)
            printf("%d ", b[i][j]);
        printf("\n");
    }

    ne_modifie_pas(x);
    printf("x = %d\n", x); /* inchange : passage par valeur */
    return 0;
}
