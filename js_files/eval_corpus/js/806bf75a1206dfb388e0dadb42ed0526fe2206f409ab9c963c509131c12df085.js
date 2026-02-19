
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    static {
FuzzerInjectionPoint(3);
        try {
FuzzerInjectionPoint(4);
            ({"e":C0,} = this);
FuzzerInjectionPoint(5);
        } catch(e2) {
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
    }

}