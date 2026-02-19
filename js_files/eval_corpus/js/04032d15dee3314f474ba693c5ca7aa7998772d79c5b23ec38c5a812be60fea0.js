
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /(?:a+)?\x60(x)(x)(x)\3*/ds;
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    return f1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v0[Symbol.asyncIterator] = f1;
FuzzerInjectionPoint(6);
async function* f4(a5, a6, a7) {
FuzzerInjectionPoint(7);
    yield* v0;
FuzzerInjectionPoint(8);
    return a7;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f4(f4, Symbol, v0).next().catch(f4);
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(12);