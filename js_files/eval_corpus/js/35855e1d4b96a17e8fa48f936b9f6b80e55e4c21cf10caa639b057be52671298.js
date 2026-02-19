
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4, a5, a6) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Object.defineProperty(("boolean").__proto__, 3, { writable: true, enumerable: true, value: F2 });
FuzzerInjectionPoint(5);
for (const v8 in "symbol") {
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);