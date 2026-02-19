
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = {};
FuzzerInjectionPoint(3);
    v4[2] = v4;
FuzzerInjectionPoint(4);
    const v5 = v4[2];
FuzzerInjectionPoint(5);
    v5[2] = v5;
FuzzerInjectionPoint(6);
    const v7 = !(!v5);
FuzzerInjectionPoint(7);
    v7 && v7;
FuzzerInjectionPoint(8);
    return a1;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v9 = f0();
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(13);
f0(v9, f0, v9);
FuzzerInjectionPoint(14);