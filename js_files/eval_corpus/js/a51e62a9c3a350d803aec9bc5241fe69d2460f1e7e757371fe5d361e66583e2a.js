
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    static {
FuzzerInjectionPoint(3);
        const v3 = eval.toString(this, eval, this, C0, eval);
FuzzerInjectionPoint(4);
        try {
FuzzerInjectionPoint(5);
            eval(v3);
FuzzerInjectionPoint(6);
        } catch(e5) {
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
    }

}