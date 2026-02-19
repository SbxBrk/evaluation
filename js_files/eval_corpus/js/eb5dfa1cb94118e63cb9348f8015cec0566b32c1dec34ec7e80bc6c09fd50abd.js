
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v6 = (a4 >>> a4) > -4;
FuzzerInjectionPoint(3);
    v6[5];
FuzzerInjectionPoint(4);
    return v6;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f1(f1, f1, f1);
FuzzerInjectionPoint(7);
const v9 = f1();
FuzzerInjectionPoint(8);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(9);
f1(-4, v9, -4);
FuzzerInjectionPoint(10);