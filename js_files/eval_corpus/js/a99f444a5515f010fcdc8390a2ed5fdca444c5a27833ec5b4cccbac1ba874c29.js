
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -2.220446049250313e-16;
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v3 = v0 || 3.867745899157613e+307;
FuzzerInjectionPoint(4);
    const v4 = v3 == v3;
FuzzerInjectionPoint(5);
    v4 && v4;
FuzzerInjectionPoint(6);
    v3 + v0;
FuzzerInjectionPoint(7);
    return ++v0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);