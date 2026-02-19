
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function* f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    "dispose" << -1.0;
FuzzerInjectionPoint(3);
    return -1.0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v7 = f0();
FuzzerInjectionPoint(6);
const v8 = f0(v7, f0, v7);
FuzzerInjectionPoint(7);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(8);
f0(v8, v7, v7);
FuzzerInjectionPoint(9);