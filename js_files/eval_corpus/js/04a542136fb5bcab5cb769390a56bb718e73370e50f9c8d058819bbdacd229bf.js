
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
async function* f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    await -9007199254740991;
FuzzerInjectionPoint(3);
    yield* a3;
FuzzerInjectionPoint(4);
    return a1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v6 = f0(f0, f0, f0);
FuzzerInjectionPoint(7);
f0(f0, v6, v6);
FuzzerInjectionPoint(8);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);