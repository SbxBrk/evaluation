
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f6(a7, a8) {
FuzzerInjectionPoint(2);
    Object.defineProperty(a8, 257, { configurable: true, enumerable: true, value: /2a[a-z](?:a+)?/g });
FuzzerInjectionPoint(3);
    return eval;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);