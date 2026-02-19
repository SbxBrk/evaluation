
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C1 {

    static [f0];

    #p(a3, a4) {
FuzzerInjectionPoint(7);
        a3.#p();
FuzzerInjectionPoint(8);
    }

    static {
FuzzerInjectionPoint(10);
        try {
FuzzerInjectionPoint(11);
            super.p();
FuzzerInjectionPoint(12);
        } catch(e8) {
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
    }

}