
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    constructor(a3, a4) {
FuzzerInjectionPoint(3);
        %PrepareFunctionForOptimization(a3);
FuzzerInjectionPoint(4);
        %OptimizeFunctionOnNextCall(Date[27]);
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
new C1();