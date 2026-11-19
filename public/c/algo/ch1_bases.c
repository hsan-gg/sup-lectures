#include <stdio.h>

/* Problème 1 du cours : factoriel (nombre de répétitions connu : boucle pour). */
unsigned long long factoriel(int n) {
    unsigned long long f = 1;
    for (int i = 1; i <= n; i++)
        f *= (unsigned long long)i;
    return f;
}

/* Problème 3 : somme jusqu'à -1 (au moins 0 répétition : boucle tant que). */
int somme_jusqu_a_moins_un(const int *valeurs, int nb) {
    int s = 0, i = 0;
    while (i < nb && valeurs[i] != -1) {
        s += valeurs[i];
        i++;
    }
    return s;
}

/* Mentions : conditionnelle imbriquée (sinon si). */
const char *mention(double moy) {
    if (moy < 10)
        return "redouble";
    else if (moy < 12)
        return "passable";
    else if (moy < 14)
        return "assez bien";
    else if (moy < 16)
        return "bien";
    return "tres bien";
}

/* Structure « selon » : le cas de la division par zéro est traité à part. */
int calcul(double x, char op, double y, double *res) {
    switch (op) {
    case '+': *res = x + y; return 1;
    case '-': *res = x - y; return 1;
    case '*': *res = x * y; return 1;
    case '/':
        if (y == 0)
            return 0;
        *res = x / y;
        return 1;
    default: return 0;
    }
}

int main(void) {
    int liste[] = {1, 5, 3, 6, -1, 9};
    double r;
    printf("5! = %llu\n", factoriel(5));
    printf("somme = %d\n", somme_jusqu_a_moins_un(liste, 6));
    printf("%s, %s, %s, %s, %s\n", mention(8), mention(11), mention(13), mention(15), mention(17));
    if (calcul(5, '+', 7, &r))
        printf("5+7=%g\n", r);
    printf("division par zero : %s\n", calcul(1, '/', 0, &r) ? "calculee" : "erreur");
    /* 8 + 12/4 = 11 et (8 + 12)/4 = 5 : priorités */
    int b = 12, c = 8, d = 4;
    printf("%d %d\n", c + b / d, (c + b) / d);
    return 0;
}
