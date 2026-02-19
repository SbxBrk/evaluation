
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    a2 ?? a2;
FuzzerInjectionPoint(3);
    a1 ?? a1;
FuzzerInjectionPoint(4);
    const v5 = {};
FuzzerInjectionPoint(5);
    v5.d = v5;
FuzzerInjectionPoint(6);
    16 * Array(2538);
FuzzerInjectionPoint(7);
    return f0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v12 = f0(f0(), f0);
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(11);
f0(v12, v12);
FuzzerInjectionPoint(12);