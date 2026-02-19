
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v2 = Array(Array);
FuzzerInjectionPoint(3);
Object.defineProperty(v2, 1000, { writable: true, configurable: true, value: v0 });
FuzzerInjectionPoint(4);
function F3(a5, a6, a7, a8) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    a5.fill(a7, Array);
FuzzerInjectionPoint(7);
    v2.concat();
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F3(v2);
FuzzerInjectionPoint(10);