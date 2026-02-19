
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2) {
FuzzerInjectionPoint(3);
        function f4() {
FuzzerInjectionPoint(4);
            return f4;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        function f5(a6) {
FuzzerInjectionPoint(7);
            return a6;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        Object.defineProperty(Uint32Array, "valueOf", { configurable: true, get: f4, set: f5 });
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
new C0(C0);
FuzzerInjectionPoint(13);
new C0();