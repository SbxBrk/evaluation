
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [8.565270123230938e+307,0.938177427682712,529201.0286120959,1000000000000.0];
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
        try {
FuzzerInjectionPoint(5);
            Reflect.apply(a2, a3, Reflect);
FuzzerInjectionPoint(6);
        } finally {
FuzzerInjectionPoint(7);
            v0.length;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
    } catch(e7) {
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return v0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);