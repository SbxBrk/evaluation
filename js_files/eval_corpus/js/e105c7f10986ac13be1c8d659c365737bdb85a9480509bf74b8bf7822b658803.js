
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
            try {
FuzzerInjectionPoint(6);
                for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(7);
                    a4 || !(!v6);
FuzzerInjectionPoint(8);
                }
FuzzerInjectionPoint(9);
            } catch(e10) {
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
            return a4;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        %OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(14);
        f5();
FuzzerInjectionPoint(15);
    }

}
FuzzerInjectionPoint(17);
const v12 = new C1(Uint8ClampedArray, Uint8ClampedArray);
FuzzerInjectionPoint(18);
new C1(v12, Uint8ClampedArray);