
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    static {
FuzzerInjectionPoint(3);
        try {
FuzzerInjectionPoint(4);
            eval("arguments");
FuzzerInjectionPoint(5);
        } catch(e5) {
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
    }

}