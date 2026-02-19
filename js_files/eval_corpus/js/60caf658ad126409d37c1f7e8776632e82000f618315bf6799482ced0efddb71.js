
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f4(a5, a6, a7, a8) {
FuzzerInjectionPoint(2);
    const v9 = {};
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f4(37163, "a", "getUTCFullYear", "a");
FuzzerInjectionPoint(5);
f4("a", "fhO", "fhO", "a");
FuzzerInjectionPoint(6);
f4("a", "fhO", "a", "fhO");
FuzzerInjectionPoint(7);
const v15 = new Uint16Array(186);
FuzzerInjectionPoint(8);
class C17 extends Uint8ClampedArray {

    constructor(a19, a20) {
FuzzerInjectionPoint(10);
        super(v15);
FuzzerInjectionPoint(11);
        function f21() {
FuzzerInjectionPoint(12);
            function f22(a23) {
FuzzerInjectionPoint(13);
                Math.log2([536870912,4]);
FuzzerInjectionPoint(14);
            }
FuzzerInjectionPoint(15);
            f22();
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
        f21();
FuzzerInjectionPoint(18);
        f21();
FuzzerInjectionPoint(19);
        %OptimizeMaglevOnNextCall(f21);
FuzzerInjectionPoint(20);
        f21();
FuzzerInjectionPoint(21);
    }

}
FuzzerInjectionPoint(23);
new C17();