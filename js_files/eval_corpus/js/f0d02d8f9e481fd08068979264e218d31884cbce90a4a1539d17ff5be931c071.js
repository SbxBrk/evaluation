
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2) {
FuzzerInjectionPoint(3);
        function f3() {
FuzzerInjectionPoint(4);
            class C4 {

            }
FuzzerInjectionPoint(6);
            C4[Symbol.dispose];
FuzzerInjectionPoint(7);
            return this;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        f3();
FuzzerInjectionPoint(10);
        f3();
FuzzerInjectionPoint(11);
        %OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(12);
        f3();
FuzzerInjectionPoint(13);
    }

}
FuzzerInjectionPoint(15);
const v11 = new C0(C0);
FuzzerInjectionPoint(16);
new C0(v11);