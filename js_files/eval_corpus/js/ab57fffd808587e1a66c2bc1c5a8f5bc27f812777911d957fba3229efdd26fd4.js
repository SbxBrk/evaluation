
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    class C2 extends WeakSet {

        #toString(a4, a5, a6) {
FuzzerInjectionPoint(4);
        }

        static {
FuzzerInjectionPoint(6);
            try {
FuzzerInjectionPoint(7);
                this.#toString();
FuzzerInjectionPoint(8);
            } catch(e9) {
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
        }

    }
FuzzerInjectionPoint(12);
    return C2;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(17);
f0();