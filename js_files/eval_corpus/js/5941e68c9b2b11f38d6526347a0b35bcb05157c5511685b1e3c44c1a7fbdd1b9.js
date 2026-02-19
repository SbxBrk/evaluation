
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = { h: F0, 1549982672: BigUint64Array };
FuzzerInjectionPoint(5);
const v5 = new Proxy(v3, v3);
FuzzerInjectionPoint(6);
Object.seal(v5);
FuzzerInjectionPoint(7);