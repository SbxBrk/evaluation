
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1953453240,1928956834,-51559,12,1,-926031438,1259241974];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    for (const v3 of v0) {
FuzzerInjectionPoint(4);
        f1 ? v0 : f1;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    eval();
FuzzerInjectionPoint(7);
    return f1;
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