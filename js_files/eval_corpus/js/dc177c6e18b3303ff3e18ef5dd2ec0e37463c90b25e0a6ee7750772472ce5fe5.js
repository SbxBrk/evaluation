
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[-13];
FuzzerInjectionPoint(2);
let v3 = "e";
FuzzerInjectionPoint(3);
class C7 extends Uint8ClampedArray {

    constructor(a9, a10) {
FuzzerInjectionPoint(5);
        super();
FuzzerInjectionPoint(6);
        function f11() {
FuzzerInjectionPoint(7);
            try {
FuzzerInjectionPoint(8);
                v3 = "o";
FuzzerInjectionPoint(9);
                this[Float64Array] = Float64Array ^ 6;
FuzzerInjectionPoint(10);
            } catch(e13) {
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        %OptimizeMaglevOnNextCall(f11);
FuzzerInjectionPoint(14);
        f11();
FuzzerInjectionPoint(15);
    }

}
FuzzerInjectionPoint(17);
const v15 = new C7();
FuzzerInjectionPoint(18);
new C7(Uint8ClampedArray, v15);