function swapKeysAndValues(obj: Record<string, number>): Record<number, string> {
    return Object.fromEntries(
        Object.entries(obj).map(([key, value]) => [value, key])
    ) as Record<number, string>;
}