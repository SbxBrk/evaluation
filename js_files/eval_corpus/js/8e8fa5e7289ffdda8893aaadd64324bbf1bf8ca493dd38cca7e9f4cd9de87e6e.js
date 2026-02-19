
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2) {
FuzzerInjectionPoint(3);
        function f3() {
FuzzerInjectionPoint(4);
            return Math.ceil(f3);
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        f3();
FuzzerInjectionPoint(7);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
const v7 = new C0(C0);
FuzzerInjectionPoint(11);
new C0();
FuzzerInjectionPoint(12);
const v9 = new C0();
FuzzerInjectionPoint(13);
const t12 = v9.constructor;
FuzzerInjectionPoint(14);
new t12(v7);