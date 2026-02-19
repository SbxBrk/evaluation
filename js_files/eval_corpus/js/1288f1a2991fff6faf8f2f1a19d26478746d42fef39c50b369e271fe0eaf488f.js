
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 extends Set {

    static {
FuzzerInjectionPoint(3);
        try {
FuzzerInjectionPoint(4);
            eval("with");
FuzzerInjectionPoint(5);
        } catch(e6) {
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
    }

}