
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    static {
FuzzerInjectionPoint(3);
        function f2() {
FuzzerInjectionPoint(4);
            return C0;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        Object.defineProperty(this, 7, { configurable: true, get: f2 });
FuzzerInjectionPoint(7);
        for (const v3 in this) {
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
    }

}