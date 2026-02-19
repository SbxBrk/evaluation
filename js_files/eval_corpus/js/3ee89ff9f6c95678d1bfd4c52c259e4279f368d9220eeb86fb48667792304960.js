
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new BigUint64Array();
FuzzerInjectionPoint(2);
class C4 {

}
FuzzerInjectionPoint(4);
class C6 extends Uint8ClampedArray {

    constructor(a8, a9) {
FuzzerInjectionPoint(6);
        super();
FuzzerInjectionPoint(7);
        function f10() {
FuzzerInjectionPoint(8);
            function f11(a12) {
FuzzerInjectionPoint(9);
                class C13 {

                    static {
FuzzerInjectionPoint(11);
                        try { this.m(f10, C13); } catch (e) {}
FuzzerInjectionPoint(12);
                    }

                    static [f10] = f10;

                }
FuzzerInjectionPoint(15);
                return f11;
FuzzerInjectionPoint(16);
            }
FuzzerInjectionPoint(17);
            f11(a9, C4);
FuzzerInjectionPoint(18);
        }
FuzzerInjectionPoint(19);
        f10();
FuzzerInjectionPoint(20);
        f10();
FuzzerInjectionPoint(21);
        %OptimizeMaglevOnNextCall(f10);
FuzzerInjectionPoint(22);
        f10();
FuzzerInjectionPoint(23);
    }

}
FuzzerInjectionPoint(25);
new C6();