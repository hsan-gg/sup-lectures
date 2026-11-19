#include <ctype.h>
#include <stdio.h>
#include <string.h>

int main(void) {
    char nom[20] = "Alabama"; /* le compilateur ajoute '\0' */
    char copie[20];
    char saisie[20];

    printf("strlen = %zu, sizeof = %zu\n", strlen(nom), sizeof nom);
    strcpy(copie, nom);
    strcat(copie, "!");
    printf("%s\n", copie);
    printf("strcmp(\"abc\", \"abd\") < 0 : %d\n", strcmp("abc", "abd") < 0);

    /* fgets lit au plus 19 caracteres : pas de debordement, contrairement a gets */
    if (fgets(saisie, sizeof saisie, stdin) != NULL) {
        saisie[strcspn(saisie, "\n")] = '\0';
        for (char *p = saisie; *p != '\0'; p++)
            *p = (char)toupper((unsigned char)*p);
        printf("%s\n", saisie);
    }
    return 0;
}
