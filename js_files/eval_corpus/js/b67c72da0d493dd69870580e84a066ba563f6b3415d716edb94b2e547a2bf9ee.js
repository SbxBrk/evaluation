
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    for (; a2;) {
FuzzerInjectionPoint(3);
        a3 = 128;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    return a3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v5 = f1();
FuzzerInjectionPoint(8);
f1(v5, 128, v5);
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(10);
f1(v5, 128, 128);
FuzzerInjectionPoint(11);