#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MAX 5

typedef struct {
    char description[50];
    char category[20];
    float amount;
} Expense;

/* Lit une ligne sans le '\n' ; renvoie 0 en fin de fichier. */
static int lireLigne(const char *invite, char *dest, size_t taille)
{
    printf("%s", invite);
    if (fgets(dest, (int)taille, stdin) == NULL) return 0;
    dest[strcspn(dest, "\n")] = '\0';
    return 1;
}

/* Ajoute une dépense au tableau ; renvoie 0 si le tableau est plein ou la saisie invalide. */
static int addExpense(Expense expenses[], int *count)
{
    if (*count >= MAX) return 0;

    Expense e;
    char ligne[64];
    printf("\nEnter details for expense %d:\n", *count + 1);
    if (!lireLigne("Description: ", e.description, sizeof e.description)) return 0;
    if (!lireLigne("Category: ", e.category, sizeof e.category)) return 0;
    if (!lireLigne("Amount: ", ligne, sizeof ligne) || sscanf(ligne, "%f", &e.amount) != 1) return 0;

    expenses[(*count)++] = e;
    return 1;
}

static float calculateTotal(const Expense expenses[], int count)
{
    float somme = 0;
    for (int i = 0; i < count; i++) somme += expenses[i].amount;
    return somme;
}

static float calculateAverage(const Expense expenses[], int count)
{
    return count > 0 ? calculateTotal(expenses, count) / (float)count : 0;
}

static void displayExpenses(const Expense expenses[], int count)
{
    printf("\nSummary of Expenses:\n--------------------------------\n");
    printf("%-20s %-15s %s\n", "Description", "Category", "Amount");
    for (int i = 0; i < count; i++)
        printf("%-20s %-15s %.2f\n", expenses[i].description, expenses[i].category, expenses[i].amount);
}

int main(void)
{
    Expense expenses[MAX];
    int count = 0;

    while (count < MAX && addExpense(expenses, &count))
        ;

    displayExpenses(expenses, count);
    printf("\nTotal Expenses: $%.2f\n", calculateTotal(expenses, count));
    printf("Average Expense: $%.2f\n", calculateAverage(expenses, count));
    return 0;
}
