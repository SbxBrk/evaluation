
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v2 = Array(Array);
FuzzerInjectionPoint(3);
Object.defineProperty(v2, 38, { writable: true, configurable: true, value: v0 });
FuzzerInjectionPoint(4);
function F3(a5, a6, a7, a8) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    v2.concat(a7, v2, a7, this, a5.fill());
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new F3(v2);
FuzzerInjectionPoint(9);