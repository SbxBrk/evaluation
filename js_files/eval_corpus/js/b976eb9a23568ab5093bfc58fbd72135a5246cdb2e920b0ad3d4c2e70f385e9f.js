
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    #f;

    constructor(a3, a4, a5, a6) {
FuzzerInjectionPoint(4);
        super[a3] = a5;
FuzzerInjectionPoint(5);
        for (const v7 in this) {
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
new C1(C1, 1865763674, C1, 1865763674);
FuzzerInjectionPoint(10);
new C1(1865763674);