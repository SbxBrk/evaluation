
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int16Array(257);
FuzzerInjectionPoint(2);
function F4() {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v6 = { 2898: F4, __proto__: Float64Array, ...v3 };
FuzzerInjectionPoint(6);
const v7 = { ...v6 };
FuzzerInjectionPoint(7);