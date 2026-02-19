
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    #c;

    constructor(a2) {
FuzzerInjectionPoint(4);
        try {
FuzzerInjectionPoint(5);
            a2.#c;
FuzzerInjectionPoint(6);
        } catch(e4) {
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
const v5 = new C0();
FuzzerInjectionPoint(11);
new C0(v5);