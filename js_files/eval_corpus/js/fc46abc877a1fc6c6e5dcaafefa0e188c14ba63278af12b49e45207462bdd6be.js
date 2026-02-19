
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return {};
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = f0().constructor;
FuzzerInjectionPoint(5);
v3.preventExtensions(f0);
FuzzerInjectionPoint(6);
v3.freeze(f0);
FuzzerInjectionPoint(7);