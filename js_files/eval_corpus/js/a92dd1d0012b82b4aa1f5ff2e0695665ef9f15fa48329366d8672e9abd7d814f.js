
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f2() {
FuzzerInjectionPoint(4);
        class C4 {

            #c = -5.778519726857723;

            m(a6, a7, a8, a9) {
FuzzerInjectionPoint(7);
                this.#c = a9;
FuzzerInjectionPoint(8);
            }

        }
FuzzerInjectionPoint(10);
        const v10 = new C4();
FuzzerInjectionPoint(11);
        v10["m"]();
FuzzerInjectionPoint(12);
        return C4;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    f2();
FuzzerInjectionPoint(15);
    f2();
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
new F0();
FuzzerInjectionPoint(18);
new F0();