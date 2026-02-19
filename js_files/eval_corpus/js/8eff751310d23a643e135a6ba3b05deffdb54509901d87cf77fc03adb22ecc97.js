
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    return BigInt64Array;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Object.defineProperty(f1(f1, f1), Symbol.species, { writable: true, configurable: true, value: f1 });
FuzzerInjectionPoint(5);