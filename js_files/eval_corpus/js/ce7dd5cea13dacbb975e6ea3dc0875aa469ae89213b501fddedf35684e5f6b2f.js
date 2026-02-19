
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2) {
FuzzerInjectionPoint(3);
        const v3 = [-65537,6,268435456,-9007199254740992,1194821931,413364799,-11];
FuzzerInjectionPoint(4);
        const v4 = [1953453240,1928956834,-51559,12,1,-926031438,1259241974];
FuzzerInjectionPoint(5);
        function f5() {
FuzzerInjectionPoint(6);
            for (const v7 of v3) {
FuzzerInjectionPoint(7);
                f5 ? v4 : f5;
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
            return eval();
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        %OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(12);
        f5();
FuzzerInjectionPoint(13);
    }

}
FuzzerInjectionPoint(15);
const v11 = new C0(C0);
FuzzerInjectionPoint(16);
new C0(v11);