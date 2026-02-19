
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    for (const v5 in v0) {
FuzzerInjectionPoint(4);
        Array[v5];
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return Array;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f3();
FuzzerInjectionPoint(9);
f3();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(11);
f3();
FuzzerInjectionPoint(12);