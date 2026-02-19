
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function* f0(a1, a2, a3, a4) {
FuzzerInjectionPoint(2);
    return a2;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v5 = f0();
FuzzerInjectionPoint(5);
v5.e = v5;
FuzzerInjectionPoint(6);
f0();
FuzzerInjectionPoint(7);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);