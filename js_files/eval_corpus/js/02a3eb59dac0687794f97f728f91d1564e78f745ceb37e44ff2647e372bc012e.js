
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = "e";
FuzzerInjectionPoint(2);
class C5 extends Uint8ClampedArray {

    constructor(a7, a8) {
FuzzerInjectionPoint(4);
        super();
FuzzerInjectionPoint(5);
        function f9() {
FuzzerInjectionPoint(6);
            try {
FuzzerInjectionPoint(7);
                f9 & (v1 = "o");
FuzzerInjectionPoint(8);
                const v11 = Float64Array % 6;
FuzzerInjectionPoint(9);
                if (C5) {
FuzzerInjectionPoint(10);
                    this[Float64Array] = v11;
FuzzerInjectionPoint(11);
                }
FuzzerInjectionPoint(12);
            } catch(e12) {
FuzzerInjectionPoint(13);
            }
FuzzerInjectionPoint(14);
            return a8;
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        %OptimizeMaglevOnNextCall(f9);
FuzzerInjectionPoint(17);
        f9();
FuzzerInjectionPoint(18);
    }

}
FuzzerInjectionPoint(20);
const v14 = new C5();
FuzzerInjectionPoint(21);
new C5(Uint8ClampedArray, v14);