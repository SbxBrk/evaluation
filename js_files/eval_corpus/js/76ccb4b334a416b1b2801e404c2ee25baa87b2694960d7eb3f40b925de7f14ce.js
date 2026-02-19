
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = new Int8Array(a1);
FuzzerInjectionPoint(3);
    v4[0] = a1;
FuzzerInjectionPoint(4);
    v4 instanceof a1;
FuzzerInjectionPoint(5);
    return f0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v7 = f0(f0(f0));
FuzzerInjectionPoint(8);
%OptimizeMaglevOnNextCall(v7);
FuzzerInjectionPoint(9);
f0(v7);
FuzzerInjectionPoint(10);