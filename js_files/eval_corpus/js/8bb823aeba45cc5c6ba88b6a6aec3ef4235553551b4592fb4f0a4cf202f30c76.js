
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C2 extends Uint8ClampedArray {

    constructor(a4, a5) {
FuzzerInjectionPoint(5);
        super();
FuzzerInjectionPoint(6);
        function f6() {
FuzzerInjectionPoint(7);
            function f7(a8) {
FuzzerInjectionPoint(8);
                Math.log2([536870912,4]);
FuzzerInjectionPoint(9);
                return f7;
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
            f7(a5, C0, C0);
FuzzerInjectionPoint(12);
            return a4;
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        f6();
FuzzerInjectionPoint(15);
        f6();
FuzzerInjectionPoint(16);
        %OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(17);
        f6();
FuzzerInjectionPoint(18);
    }

}
FuzzerInjectionPoint(20);
const v16 = new C2();
FuzzerInjectionPoint(21);
new C2(v16, Uint8ClampedArray);