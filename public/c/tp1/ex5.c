#include <stdio.h>
#include <string.h>
#include <ctype.h>

/* Exercice 2 en récursif : nombre d'occurrences de v dans t[i..n-1]. */
static int occurrences(const int t[], int n, int i, int v)
{
    if (i == n)
        return 0;
    return (t[i] == v) + occurrences(t, n, i + 1, v);
}

/* Indice de la première occurrence de v à partir de i, -1 si absente. */
static int premiere(const int t[], int n, int i, int v)
{
    if (i == n)
        return -1;
    return t[i] == v ? i : premiere(t, n, i + 1, v);
}

/* Exercice 4 en récursif : on compare les extrémités puis on traite l'intérieur. */
static int palindrome(const char *mot, size_t debut, size_t fin)
{
    if (fin <= debut)
        return 1;
    if (toupper((unsigned char)mot[debut]) != toupper((unsigned char)mot[fin]))
        return 0;
    return palindrome(mot, debut + 1, fin - 1);
}

int main(void)
{
    const int t[] = {4, 7, 2, 7, 9, 7};
    const int n = (int)(sizeof t / sizeof t[0]);
    const char *mots[] = {"LAVAL", "ELLE", "MUM", "RADAR", "ECOLE"};

    printf("7 apparaît %d fois, première fois à l'indice %d.\n",
           occurrences(t, n, 0, 7), premiere(t, n, 0, 7));
    for (size_t k = 0; k < sizeof mots / sizeof mots[0]; k++)
        printf("%s : %s\n", mots[k],
               palindrome(mots[k], 0, strlen(mots[k]) - 1) ? "palindrome" : "pas un palindrome");
    return 0;
}
