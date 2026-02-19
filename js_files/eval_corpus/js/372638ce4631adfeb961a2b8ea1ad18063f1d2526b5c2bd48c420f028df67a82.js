
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4, a5, a6) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
F2[2] = "number";
FuzzerInjectionPoint(5);
Object.defineProperty(F2, 1, { writable: true, configurable: true, enumerable: true, value: "object" });
FuzzerInjectionPoint(6);
const v9 = [F2,F2];
FuzzerInjectionPoint(7);
Reflect.apply(("toString").localeCompare, F2, v9);
FuzzerInjectionPoint(8);