export function formatScore(math, eng, sci, his) {
    return (Math.round(math + eng + sci + his)/ 4).toFixed(2)
}