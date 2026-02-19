
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    return Math.PI;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Object.defineProperty(Math, "toString", { configurable: true, enumerable: true, value: f1 });
FuzzerInjectionPoint(5);
Math.tan(Math);
FuzzerInjectionPoint(6);