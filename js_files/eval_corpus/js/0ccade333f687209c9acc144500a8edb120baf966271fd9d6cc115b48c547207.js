
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    constructor(a3, a4) {
FuzzerInjectionPoint(3);
        %PrepareFunctionForOptimization(a3);
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
const v5 = new C1();
FuzzerInjectionPoint(7);
const t6 = v5.constructor;
FuzzerInjectionPoint(8);
new t6(129);