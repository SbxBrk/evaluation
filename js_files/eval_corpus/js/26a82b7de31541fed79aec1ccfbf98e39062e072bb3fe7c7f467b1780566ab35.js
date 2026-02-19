
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 15;
FuzzerInjectionPoint(2);
class C1 {

    constructor(a3, a4) {
FuzzerInjectionPoint(4);
        function f5(a6, a7, a8) {
FuzzerInjectionPoint(5);
            const v11 = ([536870912,4])[1];
FuzzerInjectionPoint(6);
            const v12 = v11 | v11;
FuzzerInjectionPoint(7);
            for (const v14 in {}) {
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
            Date * v12;
FuzzerInjectionPoint(10);
            v0++;
FuzzerInjectionPoint(11);
            return a8;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(14);
        f5(C1, v0, C1);
FuzzerInjectionPoint(15);
    }

}
FuzzerInjectionPoint(17);
new C1();
FuzzerInjectionPoint(18);
new C1();