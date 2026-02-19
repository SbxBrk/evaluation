
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends WeakSet {

    #toString(a3, a4, a5) {
FuzzerInjectionPoint(3);
    }

    static {
FuzzerInjectionPoint(5);
        try {
FuzzerInjectionPoint(6);
            this.#toString();
FuzzerInjectionPoint(7);
        } catch(e8) {
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
    }

}