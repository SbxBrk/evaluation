
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Symbol.toPrimitive;
FuzzerInjectionPoint(2);
class C3 extends Uint8ClampedArray {

    constructor(a5, a6) {
FuzzerInjectionPoint(4);
        super();
FuzzerInjectionPoint(5);
        function f7() {
FuzzerInjectionPoint(6);
            try {
FuzzerInjectionPoint(7);
                v2 << Symbol;
FuzzerInjectionPoint(8);
                /9/mudsgi;
FuzzerInjectionPoint(9);
            } catch(e10) {
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
            return v2;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        %OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(14);
        f7();
FuzzerInjectionPoint(15);
    }

}
FuzzerInjectionPoint(17);
new C3();
FuzzerInjectionPoint(18);
new C3();