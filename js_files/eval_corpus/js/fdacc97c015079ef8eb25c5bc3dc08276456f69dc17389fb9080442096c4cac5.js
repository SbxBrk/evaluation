
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array(186);
FuzzerInjectionPoint(2);
class C4 extends Uint8ClampedArray {

    constructor(a6, a7) {
FuzzerInjectionPoint(4);
        super(v2);
FuzzerInjectionPoint(5);
        function f8() {
FuzzerInjectionPoint(6);
            function f9(a10) {
FuzzerInjectionPoint(7);
                Math.log2([536870912,4]);
FuzzerInjectionPoint(8);
                return f8;
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
            f9(a7);
FuzzerInjectionPoint(11);
            return C4;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        f8();
FuzzerInjectionPoint(14);
        f8();
FuzzerInjectionPoint(15);
        %OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(16);
        f8();
FuzzerInjectionPoint(17);
    }

}
FuzzerInjectionPoint(19);
const v18 = new C4(Uint8ClampedArray, 186);
FuzzerInjectionPoint(20);
new C4(v18, v18);