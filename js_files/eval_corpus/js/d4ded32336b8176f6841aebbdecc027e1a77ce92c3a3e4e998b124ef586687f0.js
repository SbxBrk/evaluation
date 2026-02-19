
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
                    const v8 = !(!v6);
FuzzerInjectionPoint(8);
                    v8 || v8;
FuzzerInjectionPoint(9);
                }
FuzzerInjectionPoint(10);
            } catch(e10) {
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
            return C1;
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        %OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(15);
        f5();
FuzzerInjectionPoint(16);
    }

}
FuzzerInjectionPoint(18);
new C1(Uint8ClampedArray, Uint8ClampedArray);
FuzzerInjectionPoint(19);
new C1();