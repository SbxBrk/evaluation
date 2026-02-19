
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    arguments[1] = arguments;
FuzzerInjectionPoint(3);
    function f5() {
FuzzerInjectionPoint(4);
        return a2;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    function f6(a7) {
FuzzerInjectionPoint(7);
        return a7;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    Object.defineProperty(arguments, 1, { configurable: true, enumerable: true, get: f5, set: f6 });
FuzzerInjectionPoint(10);
    return a1;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);