
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    static {
FuzzerInjectionPoint(3);
        for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(4);
        }
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
try { ("n").matchAll(C0); } catch (e) {}