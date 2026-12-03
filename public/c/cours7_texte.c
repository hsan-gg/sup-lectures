#include <stdio.h>

int main(void)
{
    FILE *f = fopen("notes.txt", "w");          /* "w" : crée ou écrase */
    if (f == NULL) { perror("notes.txt"); return 1; }
    fprintf(f, "%s %d\n", "alice", 15);
    fputs("bob 12\n", f);
    fputc('c', f); fputs("lara 17\n", f);
    fclose(f);

    f = fopen("notes.txt", "a");                /* "a" : ajoute à la fin */
    if (f == NULL) { perror("notes.txt"); return 1; }
    fprintf(f, "denis %d\n", 9);
    fclose(f);

    f = fopen("notes.txt", "r");
    if (f == NULL) { perror("notes.txt"); return 1; }
    char nom[32];
    int note, n = 0, somme = 0;
    while (fscanf(f, "%31s %d", nom, &note) == 2) {   /* teste le nombre de champs lus */
        printf("%s : %d\n", nom, note);
        somme += note; n++;
    }
    fclose(f);
    printf("moyenne = %.2f\n", (double)somme / n);
    return 0;
}
