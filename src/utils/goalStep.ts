// Sayaçlı hedeflerde − / + butonlarının kaçar kaçar artıracağı.
// Örneğin 60 dakikalık bir hedef 60 kez değil, 10'ar 10'ar (6 dokunuşta) tamamlanır.
export function stepFor(target: number): number {
    if (target <= 10) return 1;
    if (target <= 30) return 5;
    if (target <= 100) return 10;
    if (target <= 300) return 25;
    return 50;
}