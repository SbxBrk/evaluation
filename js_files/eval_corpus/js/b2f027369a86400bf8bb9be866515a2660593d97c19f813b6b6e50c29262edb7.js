
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v7 = [F0,F0,F0,F0];
FuzzerInjectionPoint(5);
Reflect.apply(("toString").localeCompare, F0, v7);
FuzzerInjectionPoint(6);