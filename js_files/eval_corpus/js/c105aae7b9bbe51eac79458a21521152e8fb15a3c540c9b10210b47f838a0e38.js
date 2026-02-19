
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    let v7 = "e";
FuzzerInjectionPoint(4);
    class C10 extends Uint8ClampedArray {

        constructor(a12, a13) {
FuzzerInjectionPoint(6);
            super();
FuzzerInjectionPoint(7);
            function f14() {
FuzzerInjectionPoint(8);
                try {
FuzzerInjectionPoint(9);
                    f14 & (v7 = "o");
FuzzerInjectionPoint(10);
                    this[Float64Array] = Float64Array;
FuzzerInjectionPoint(11);
                } catch(e16) {
FuzzerInjectionPoint(12);
                }
FuzzerInjectionPoint(13);
            }
FuzzerInjectionPoint(14);
            %OptimizeMaglevOnNextCall(f14);
FuzzerInjectionPoint(15);
            f14();
FuzzerInjectionPoint(16);
        }

    }
FuzzerInjectionPoint(18);
    new C10();
FuzzerInjectionPoint(19);
    new C10();
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
new F0();