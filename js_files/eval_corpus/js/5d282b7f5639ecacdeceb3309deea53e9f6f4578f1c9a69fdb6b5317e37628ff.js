
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    class C3 extends Set {

        constructor(a5, a6, a7, a8) {
FuzzerInjectionPoint(6);
            function F11(a13) {
FuzzerInjectionPoint(7);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
            const v15 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(10);
            new Float32Array(F11, ...v15, 4096);
FuzzerInjectionPoint(11);
            super();
FuzzerInjectionPoint(12);
        }

    }
FuzzerInjectionPoint(14);
    const v17 = new C3();
FuzzerInjectionPoint(15);
    return v17;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
C0.toString = f1;
FuzzerInjectionPoint(18);
C0.toString();