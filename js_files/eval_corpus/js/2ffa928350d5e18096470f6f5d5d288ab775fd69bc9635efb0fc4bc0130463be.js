
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
class C2 extends Uint8ClampedArray {

    constructor(a4, a5) {
FuzzerInjectionPoint(4);
        super();
FuzzerInjectionPoint(5);
        function f6() {
FuzzerInjectionPoint(6);
            for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(7);
                !(!v0) || this;
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
            return Uint8ClampedArray;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        %OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(12);
        f6();
FuzzerInjectionPoint(13);
    }

}
FuzzerInjectionPoint(15);
new C2();
FuzzerInjectionPoint(16);
new C2();