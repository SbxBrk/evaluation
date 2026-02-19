
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = [-65537,6,268435456,-9007199254740992,1194821931,413364799,-11];
FuzzerInjectionPoint(3);
    const v5 = [1953453240,1928956834,-51559,12,1,-926031438,1259241974];
FuzzerInjectionPoint(4);
    function f6() {
FuzzerInjectionPoint(5);
        for (const v8 of v4) {
FuzzerInjectionPoint(6);
            f6 ? v5 : f6;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        eval();
FuzzerInjectionPoint(9);
        return f0;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f6();
FuzzerInjectionPoint(12);
    f6();
FuzzerInjectionPoint(13);
    %OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(14);
    f6();
FuzzerInjectionPoint(15);
    return f0;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);