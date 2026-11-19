#include <stdio.h>
#include <string.h>

/* Nombre de mots : nombre d'espaces + 1 (un seul espace entre les mots, chaîne non vide). */
int nb_mots(const char *ph) {
    int nb_esp = 0;
    for (int i = 0; ph[i] != '\0'; i++)
        if (ph[i] == ' ')
            nb_esp++;
    return nb_esp + 1;
}

#define L 7
#define C 5

/* Somme, maximum et minimum d'une matrice 7 x 5. */
void stats(int m[L][C], int *somme, int *max, int *min) {
    *somme = 0;
    *max = *min = m[0][0];
    for (int i = 0; i < L; i++)
        for (int j = 0; j < C; j++) {
            *somme += m[i][j];
            if (m[i][j] > *max)
                *max = m[i][j];
            if (m[i][j] < *min)
                *min = m[i][j];
        }
}

int main(void) {
    printf("mots : %d\n", nb_mots("Algo et Prog"));

    /* fonctions standard sur les chaînes (indices du cours : à partir de 1) */
    char s[32] = "Algo et Prog";
    printf("longueur = %zu\n", strlen(s));               /* 12 */
    printf("position(\"et\") = %ld\n", strstr(s, "et") - s + 1); /* 6 */
    printf("copie(s, 9, 4) = %.4s\n", s + 8);            /* Prog */

    int m[L][C], k = 1;
    for (int i = 0; i < L; i++)
        for (int j = 0; j < C; j++)
            m[i][j] = k++;
    int somme, max, min;
    stats(m, &somme, &max, &min);
    printf("somme = %d, max = %d, min = %d\n", somme, max, min); /* 630, 35, 1 */

    /* adresse de T[i] = adresse de T[1] + (i-1)*taille ; en C, tableau indicé depuis 0 */
    int t[30];
    printf("ecart T[5]-T[1] = %td octets\n", (char *)&t[4] - (char *)&t[0]); /* 16 */
    return 0;
}
