#include <stdio.h>
#include <string.h>

static int palindrome(const char *s)
{
    for (size_t i = 0, j = strlen(s); i < j / 2; i++)
        if (s[i] != s[j - 1 - i]) return 0;
    return 1;
}

int main(void)
{
    FILE *in = fopen("mots.txt", "r");
    FILE *out = fopen("palindrome.txt", "w");
    if (in == NULL || out == NULL) {
        perror("ouverture");
        if (in) fclose(in);
        if (out) fclose(out);
        return 1;
    }

    char mot[128];
    int n = 0;
    while (fscanf(in, "%127s", mot) == 1)
        if (palindrome(mot)) { fprintf(out, "%s\n", mot); n++; }
    fclose(in);
    fclose(out);
    printf("%d palindrome(s)\n", n);
    return 0;
}
