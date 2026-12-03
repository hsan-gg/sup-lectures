#include <stdio.h>

#define DIM 5

int main(void)
{
    float t[DIM] = {1.5f, 2.5f, 3.5f, 4.5f, 5.5f}, u[DIM];

    FILE *f = fopen("mesures.bin", "wb");
    if (f == NULL) { perror("mesures.bin"); return 1; }
    if (fwrite(t, sizeof(float), DIM, f) != DIM) { fclose(f); return 1; }
    fclose(f);

    f = fopen("mesures.bin", "rb");
    if (f == NULL) { perror("mesures.bin"); return 1; }
    size_t lus = fread(u, sizeof(float), DIM, f);   /* nombre d'éléments lus */
    fseek(f, 0, SEEK_END);
    printf("%zu éléments lus, fichier de %ld octets\n", lus, ftell(f));
    fclose(f);

    for (size_t i = 0; i < lus; i++) printf("%.1f ", u[i]);
    printf("\n");
    return 0;
}
