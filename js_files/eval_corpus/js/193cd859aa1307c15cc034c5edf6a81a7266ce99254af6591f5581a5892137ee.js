
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    static {
FuzzerInjectionPoint(3);
        function f3() {
FuzzerInjectionPoint(4);
            return 1.0500911507840616e+308;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        function f4(a5) {
FuzzerInjectionPoint(7);
            return this;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        Object.defineProperty(this, "m", { configurable: true, enumerable: true, get: f3, set: f4 });
FuzzerInjectionPoint(10);
    }

    static 6 = 1.0500911507840616e+308;

}
FuzzerInjectionPoint(13);
({}).constructor.entries(C1);