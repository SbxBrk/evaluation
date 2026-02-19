
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Object.defineProperty(F1, 1, { writable: true, configurable: true, enumerable: true, value: "object" });
FuzzerInjectionPoint(5);
const v8 = [F1,F1];
FuzzerInjectionPoint(6);
Reflect.apply(("toString").localeCompare, F1, v8);
FuzzerInjectionPoint(7);