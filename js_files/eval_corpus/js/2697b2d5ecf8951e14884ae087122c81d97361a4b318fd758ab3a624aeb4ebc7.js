
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Symbol.toString = Symbol;
FuzzerInjectionPoint(5);
Object.defineProperty(F0, Symbol, { configurable: true, enumerable: true, value: F0 });
FuzzerInjectionPoint(6);