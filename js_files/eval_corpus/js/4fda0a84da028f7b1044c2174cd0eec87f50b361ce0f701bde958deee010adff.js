
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    static {
FuzzerInjectionPoint(3);
        for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(4);
            try {
FuzzerInjectionPoint(5);
                [WeakMap,...v2];
FuzzerInjectionPoint(6);
            } catch(e5) {
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
    }

    static {
FuzzerInjectionPoint(11);
    }

}