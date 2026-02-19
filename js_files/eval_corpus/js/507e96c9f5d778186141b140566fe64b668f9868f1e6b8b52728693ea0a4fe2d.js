
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-65537,6,268435456,-9007199254740992,1194821931,413364799,-11];
FuzzerInjectionPoint(2);
const v1 = [1953453240,1928956834,-51559,12,1,-926031438,1259241974];
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    for (const v4 of v0) {
FuzzerInjectionPoint(5);
        f2 ? v1 : f2;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    eval();
FuzzerInjectionPoint(8);
    return eval;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);