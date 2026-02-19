
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Uint8ClampedArray {

    constructor(a3, a4) {
FuzzerInjectionPoint(3);
        super();
FuzzerInjectionPoint(4);
        function f5() {
FuzzerInjectionPoint(5);
            for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(6);
                !(!v6) || this;
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
            return C1;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        %OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(11);
        f5();
FuzzerInjectionPoint(12);
    }

}
FuzzerInjectionPoint(14);
new C1();
FuzzerInjectionPoint(15);
new C1();