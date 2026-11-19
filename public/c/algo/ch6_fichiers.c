#include <ctype.h>
#include <stdio.h>
#include <string.h>

/* Nombre de lettres (non accentuées) d'une ligne. */
int lettres(const char *ch) {
    int n = 0;
    for (int i = 0; ch[i] != '\0'; i++)
        if ((ch[i] >= 'A' && ch[i] <= 'Z') || (ch[i] >= 'a' && ch[i] <= 'z'))
            n++;
    return n;
}

/* Schéma classique de parcours d'un fichier texte, ligne par ligne. */
int compter_lettres(const char *chemin) {
    FILE *f = fopen(chemin, "r");
    char ligne[256];
    int nb = 0;
    if (f == NULL)
        return -1; /* on ne peut pas ouvrir en lecture un fichier inexistant */
    while (fgets(ligne, sizeof ligne, f) != NULL)
        nb += lettres(ligne);
    fclose(f); /* celui qui ouvre le fichier le ferme */
    return nb;
}

/* carres.txt : "w" crée, "a" ajoute à la fin. */
int creer_carres(const char *chemin, int n) {
    FILE *f = fopen(chemin, "w");
    int s = 0;
    if (f == NULL)
        return -1;
    for (int i = 1; i <= n; i++) {
        fprintf(f, "%d\n", i * i);
        s += i * i;
    }
    fclose(f);
    f = fopen(chemin, "a");
    if (f == NULL)
        return -1;
    fprintf(f, "%d\n", s);
    fclose(f);
    return s;
}

typedef struct {
    char nom[20];
    float moy;
} Eleve; /* tous les blocs ont la même taille : accès direct possible */

int main(void) {
    FILE *f = fopen("/tmp/ch6_paragraphe.txt", "w");
    fputs("xyz 20!\nAbc def\n", f);
    fclose(f);
    printf("lettres = %d, lettres(\"xyz 20!\") = %d\n", compter_lettres("/tmp/ch6_paragraphe.txt"), lettres("xyz 20!"));
    printf("somme des carres (n = 3) = %d\n", creer_carres("/tmp/ch6_carres.txt", 3));

    f = fopen("/tmp/ch6_eleves.dat", "wb");
    Eleve e[3] = {{"Ali", 14.5f}, {"Sana", 16}, {"Omar", 9.75f}};
    fwrite(e, sizeof(Eleve), 3, f);
    fclose(f);

    f = fopen("/tmp/ch6_eleves.dat", "rb+"); /* mise à jour : lecture + écriture */
    Eleve x;
    fseek(f, (long)(1 * sizeof(Eleve)), SEEK_SET); /* Positionner(f, 1) */
    fread(&x, sizeof x, 1, f);                       /* la tête avance en 2 */
    x.moy += 1;
    fseek(f, (long)(1 * sizeof(Eleve)), SEEK_SET); /* retour sur le bloc 1 */
    fwrite(&x, sizeof x, 1, f);
    fseek(f, 0, SEEK_END);
    printf("taille du fichier = %ld blocs de %zu octets\n", ftell(f) / (long)sizeof(Eleve), sizeof(Eleve));
    fseek(f, (long)(1 * sizeof(Eleve)), SEEK_SET);
    fread(&x, sizeof x, 1, f);
    printf("%s %.1f\n", x.nom, x.moy);
    fclose(f);
    return 0;
}
