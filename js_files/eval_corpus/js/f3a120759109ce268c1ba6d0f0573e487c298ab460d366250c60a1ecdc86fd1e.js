
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Uint8ClampedArray {

    constructor(a3, a4) {
FuzzerInjectionPoint(3);
        super();
FuzzerInjectionPoint(4);
        Array[4] = /7KA/mvs;
FuzzerInjectionPoint(5);
        function f7() {
FuzzerInjectionPoint(6);
            if (a3) {
FuzzerInjectionPoint(7);
                a4();
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
            return Array;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        %OptimizeMaglevOnNextCall(C1);
FuzzerInjectionPoint(12);
    }

}
FuzzerInjectionPoint(14);
const v9 = new C1();
FuzzerInjectionPoint(15);
new C1(v9, C1);
FuzzerInjectionPoint(16);
new C1();