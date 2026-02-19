
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    static {
FuzzerInjectionPoint(3);
    }

}
FuzzerInjectionPoint(5);
try { JSON.rawJSON(C0); } catch (e) {}