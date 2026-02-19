
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
async function* f2(a3, a4, a5, a6) {
FuzzerInjectionPoint(2);
    const v7 = await a5;
FuzzerInjectionPoint(3);
    try { v7(Float32Array, a4, a3, undefined, f2); } catch (e) {}
FuzzerInjectionPoint(4);
    yield undefined;
FuzzerInjectionPoint(5);
    return Float32Array;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2().next(f2);
FuzzerInjectionPoint(8);