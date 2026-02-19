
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
            if (a3) {
FuzzerInjectionPoint(6);
                a4();
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
            return Uint8ClampedArray;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        %OptimizeMaglevOnNextCall(C1);
FuzzerInjectionPoint(11);
    }

}
FuzzerInjectionPoint(13);
new C1();
FuzzerInjectionPoint(14);
new C1();
FuzzerInjectionPoint(15);
new C1(C1, Uint8ClampedArray);