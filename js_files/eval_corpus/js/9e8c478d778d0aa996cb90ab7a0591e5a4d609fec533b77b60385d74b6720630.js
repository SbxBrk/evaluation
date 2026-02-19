
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int8Array(Int8Array);
FuzzerInjectionPoint(2);
async function* f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    yield* v1;
FuzzerInjectionPoint(4);
    return a5;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f2(v1, v1, f2).next();
FuzzerInjectionPoint(7);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(8);