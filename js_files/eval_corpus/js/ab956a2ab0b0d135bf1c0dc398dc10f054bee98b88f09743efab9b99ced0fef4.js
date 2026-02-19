
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f2(a3, a4) {
FuzzerInjectionPoint(3);
        function f5() {
FuzzerInjectionPoint(4);
            return a3;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        function f6(a7) {
FuzzerInjectionPoint(7);
            return f6;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        Object.defineProperty(a4, "constructor", { configurable: true, get: f5, set: f6 });
FuzzerInjectionPoint(10);
        return a1;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f2(f2, f0);
FuzzerInjectionPoint(13);
    new Promise(f2);
FuzzerInjectionPoint(14);
    return f0;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0(f0);
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);