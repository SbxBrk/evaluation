
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
async function* f0(a1, a2, a3, a4) {
FuzzerInjectionPoint(2);
    await a2;
FuzzerInjectionPoint(3);
    yield* a3;
FuzzerInjectionPoint(4);
    return a3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
Array.fromAsync(f0(f0, f0, f0, f0)).then(Uint8Array, Array);
FuzzerInjectionPoint(7);