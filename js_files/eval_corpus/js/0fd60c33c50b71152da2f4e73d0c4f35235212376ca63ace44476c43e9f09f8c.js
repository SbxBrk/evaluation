
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
class C1 extends f0 {

    #b = f0;

    constructor(a3, a4, a5) {
FuzzerInjectionPoint(6);
        super();
FuzzerInjectionPoint(7);
        try {
FuzzerInjectionPoint(8);
            f0.#b = a3;
FuzzerInjectionPoint(9);
        } catch(e6) {
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
    }

}
FuzzerInjectionPoint(13);
new C1();