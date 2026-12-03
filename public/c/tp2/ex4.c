#include <stdio.h>
#include <ctype.h>

int main(void)
{
    FILE *f = fopen("exple.dat", "r");
    if (f == NULL) { perror("exple.dat"); return 1; }

    int freq[26] = {0}, c, total = 0;
    while ((c = fgetc(f)) != EOF)
        if (isalpha(c)) { freq[tolower(c) - 'a']++; total++; }   /* lettres non accentuées */
    fclose(f);

    for (int i = 0; i < 26; i++)
        if (freq[i] > 0)
            printf("%c : %d (%.1f %%)\n", 'a' + i, freq[i], 100.0 * freq[i] / total);
    return 0;
}
