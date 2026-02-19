
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    for (const v3 in v0) {
FuzzerInjectionPoint(4);
        Array[v3];
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    v0.c = Uint8Array;
FuzzerInjectionPoint(7);
    return Array;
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