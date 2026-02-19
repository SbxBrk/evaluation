
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = new Set();
FuzzerInjectionPoint(5);
const t4 = v3.entries();
FuzzerInjectionPoint(6);
t4[Symbol.iterator] = F0;
FuzzerInjectionPoint(7);