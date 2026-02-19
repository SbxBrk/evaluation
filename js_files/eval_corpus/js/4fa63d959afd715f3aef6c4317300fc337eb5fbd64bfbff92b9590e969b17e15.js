
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    function f3(a4) {
FuzzerInjectionPoint(3);
        return "setMilliseconds";
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    return f3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Object.defineProperty(Date, "toString", { configurable: true, get: f2 });
FuzzerInjectionPoint(8);
new Date(Date);
FuzzerInjectionPoint(9);