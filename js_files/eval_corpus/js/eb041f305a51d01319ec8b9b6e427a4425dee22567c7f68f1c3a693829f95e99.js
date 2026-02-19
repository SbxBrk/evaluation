
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /(?:a+)?\x60(x)(x)(x)\3*/ds;
FuzzerInjectionPoint(2);
async function* f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    yield* a5.dotAll;
FuzzerInjectionPoint(4);
    return a5;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f2(f2, Symbol, v0).next().catch(f2);
FuzzerInjectionPoint(7);