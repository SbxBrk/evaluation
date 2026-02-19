
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = ({})[105];
FuzzerInjectionPoint(3);
    const v6 = Math.expm1();
FuzzerInjectionPoint(4);
    const v7 = !v4;
FuzzerInjectionPoint(5);
    v7 && v7;
FuzzerInjectionPoint(6);
    return v6;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v9 = f0(f0, f0);
FuzzerInjectionPoint(9);
f0(v9, v9);
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(11);
f0(v9, f0);
FuzzerInjectionPoint(12);