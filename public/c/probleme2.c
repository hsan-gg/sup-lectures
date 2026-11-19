#include <stdio.h>
#include <stdlib.h>

int longueur(char *s) {
    char *p = s;
    while (*p)
        p++;
    return (int)(p - s);
}
char *copier_mot(char *s, int debut, int len) {
    char *p = malloc((size_t)len + 1);
    if (p == NULL)
        return NULL;
    for (int i = 0; i < len; i++)
        p[i] = s[debut + i];
    p[len] = '\0';
    return p;
}
char **decouper(char *phrase, int *nb_mots) {
    int n = 0;
    for (int i = 0; phrase[i] != '\0'; i++) {
        if (phrase[i] != ' ' && (i == 0 || phrase[i - 1] == ' '))
            n++;
    }
    char **tab = malloc((n + 1) * sizeof(char *));
    if (tab == NULL) {
        *nb_mots = 0;
        return NULL;
    }
    int i = 0;
    for (int k = 0; k < n; k++) {
        while (phrase[i] == ' ')
            i++;
        int debut = i;
        while (phrase[i] != '\0' && phrase[i] != ' ')
            i++;
        tab[k] = copier_mot(phrase, debut, i - debut);
        if (tab[k] == NULL) {
            for (int j = 0; j < k; j++)
                free(tab[j]);
            free(tab);
            *nb_mots = 0;
            return NULL;
        }
    }
    tab[n] = NULL;
    *nb_mots = n;
    return tab;
}
void echanger_mots(char **a, char **b) {
    char *tmp = *a;
    *a = *b;
    *b = tmp;
}
int comparer(char *a, char *b) {
    while (*a != '\0' && *a == *b) {
        a++;
        b++;
    }
    return (unsigned char)*a - (unsigned char)*b;
}
void trier_mots(char **mots, int n) {
    int i, j, min;

    for (i = 0; i < n - 1; i++) {
        min = i;
        for (j = i + 1; j < n; j++) {
            if (comparer(mots[j], mots[min]) < 0)
                min = j;
        }
        if (min != i)
            echanger_mots(&mots[i], &mots[min]);
    }
}

char **epurer(char **mots, int *n, int min_len) {
    int i, k = 0;
    char **nouveau;

    for (i = 0; i < *n; i++) {
        if (longueur(mots[i]) < min_len ||
            (k > 0 && comparer(mots[i], mots[k - 1]) == 0))
            free(mots[i]); /* mot trop court ou doublon */
        else
            mots[k++] = mots[i]; /* mot conservé : on le tasse */
    }
    mots[k] = NULL;
    *n = k;

    nouveau = realloc(mots, (k + 1) * sizeof(char *));
    if (nouveau == NULL)
        return mots; /* réduction échouée : ancien tableau utilisable */
    return nouveau;
}

void liberer_mots(char **mots) {
    int i;

    if (mots == NULL)
        return;
    for (i = 0; mots[i] != NULL; i++)
        free(mots[i]);
    free(mots);
}

int main(void) {
    char *phrase = "  le chat et le chien dorment sur le chat  ";
    char *vide = "";
    int nb, i;
    char **mots;
    char *m;

    printf("longueur(phrase) = %d\n", longueur(phrase));
    m = copier_mot(phrase, 5, 4);
    if (m == NULL) {
        printf("copier_mot : echec\n");
        return 1;
    }
    printf("copier_mot(phrase, 5, 4) = \"%s\"\n", m);
    free(m);

    printf("Test A\n");
    mots = decouper(phrase, &nb);
    if (mots == NULL) {
        printf("decouper : echec\n");
        return 1;
    }
    printf("Apres decoupage (%d mots) :\n", nb);
    for (i = 0; mots[i] != NULL; i++)
        printf("  [%d] %s\n", i, mots[i]);

    trier_mots(mots, nb);
    printf("Apres tri :\n");
    for (i = 0; mots[i] != NULL; i++)
        printf("  [%d] %s\n", i, mots[i]);

    mots = epurer(mots, &nb, 3);
    printf("Apres epuration (%d mots) :\n", nb);
    for (i = 0; mots[i] != NULL; i++)
        printf("  [%d] %s\n", i, mots[i]);
    liberer_mots(mots);

    printf("Test B\n");
    mots = decouper(vide, &nb);
    if (mots == NULL) {
        printf("decouper : echec\n");
        return 1;
    }
    printf("nb = %d, mots[0] %s NULL\n", nb, mots[0] == NULL ? "==" : "!=");
    liberer_mots(mots);
    liberer_mots(NULL);
    printf("liberer_mots(NULL) accepte\n");
    return 0;
}
