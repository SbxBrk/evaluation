
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    class C4 {

        #c = -5.778519726857723;

        static {
FuzzerInjectionPoint(6);
            try {
FuzzerInjectionPoint(7);
                this.#c;
FuzzerInjectionPoint(8);
            } catch(e7) {
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
        }

    }
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
new F0();
FuzzerInjectionPoint(14);
new F0();