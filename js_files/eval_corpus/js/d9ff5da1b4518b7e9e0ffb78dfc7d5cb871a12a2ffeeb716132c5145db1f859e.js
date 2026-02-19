
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v6 = ("boolean").__proto__;
FuzzerInjectionPoint(5);
Object.defineProperty(v6, 3, { writable: true, enumerable: true, value: F1 });
FuzzerInjectionPoint(6);
for (const v7 in v6) {
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);