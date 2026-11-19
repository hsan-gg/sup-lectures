#include <ctype.h>
#include <stdio.h>
#include <string.h>

/* Exercice 1 : compression RLE par plages de 3 caractères identiques ou plus. */
void rle(const char *ch1, char *ch2) {
    int i = 0, n = (int)strlen(ch1);
    ch2[0] = '\0';
    while (i < n) {
        int nb = 1;
        while (i + nb < n && ch1[i + nb] == ch1[i])
            nb++;
        char tmp[16];
        if (nb >= 3)
            snprintf(tmp, sizeof tmp, "%d%c", nb, ch1[i]);
        else
            snprintf(tmp, sizeof tmp, "%.*s", nb, ch1 + i); /* 1 ou 2 caractères conservés tels quels */
        strcat(ch2, tmp);
        i += nb; /* on saute toute la plage */
    }
}

/* Exercice 2 : rotation à droite de k positions (taille globale N). */
#define N 5
void rotation(int t[N], int k) {
    int temp[N];
    for (int i = 0; i < N; i++)
        temp[(i + k) % N] = t[i];
    memcpy(t, temp, sizeof temp);
}

/* Exercice 3 : effacer les chiffres d'une chaîne, récursivement (résultat dans un tampon). */
void effacer_chiffre(const char *ch, char *res) {
    if (*ch == '\0') {
        *res = '\0';
    } else if (isdigit((unsigned char)*ch)) {
        effacer_chiffre(ch + 1, res);
    } else {
        *res = *ch;
        effacer_chiffre(ch + 1, res + 1);
    }
}

/* Exercice 4 : nombre de copies par titre. Un titre déjà vu plus haut n'est pas traité deux fois. */
typedef struct {
    char titre[31];
} Film1;

int main(void) {
    const char *tests[] = {"AAABBCDDDD", "ABCDEF", "AABBCC", "AAACCCBB"};
    char r[64];
    for (int i = 0; i < 4; i++) {
        rle(tests[i], r);
        printf("%s -> %s\n", tests[i], r);
    }
    int t[N] = {1, 2, 3, 4, 5};
    rotation(t, 2);
    for (int i = 0; i < N; i++)
        printf("%d ", t[i]);
    printf("\n");
    effacer_chiffre("a1b22c3", r);
    printf("%s\n", r);

    Film1 f[] = {{"Serial Lovers"}, {"Le saint"}, {"Serial Lovers"}, {"Poursuite"}, {"Serial Lovers"}, {"Le saint"}, {"Poursuite"}, {"Autre"}};
    int n = 8;
    for (int i = 0; i < n; i++) {
        int deja_vu = 0, nb = 0;
        for (int j = 0; j < n; j++)
            if (strcmp(f[j].titre, f[i].titre) == 0) {
                if (j < i)
                    deja_vu = 1;
                else
                    nb++;
            }
        if (!deja_vu)
            printf("%s : %d\n", f[i].titre, nb);
    }
    return 0;
}
