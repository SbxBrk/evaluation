
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Map();
FuzzerInjectionPoint(2);
class C2 extends Map {

    constructor(a4) {
FuzzerInjectionPoint(4);
        super();
FuzzerInjectionPoint(5);
        const v5 = a4.values();
FuzzerInjectionPoint(6);
        function f6() {
FuzzerInjectionPoint(7);
            return v5;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        %PrepareFunctionForOptimization(f6);
FuzzerInjectionPoint(10);
        %OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(11);
        f6();
FuzzerInjectionPoint(12);
    }

}
FuzzerInjectionPoint(14);
new C2(v1);