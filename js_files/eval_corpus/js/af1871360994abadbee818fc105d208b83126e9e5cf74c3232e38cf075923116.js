
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = new Int8Array(a2);
FuzzerInjectionPoint(3);
    v4[0] = v4;
FuzzerInjectionPoint(4);
    v4 instanceof Int8Array;
FuzzerInjectionPoint(5);
    return f0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v6 = f0(f0, f0);
FuzzerInjectionPoint(8);
const v7 = f0(v6, v6);
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(10);
f0(v7, f0);
FuzzerInjectionPoint(11);