
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
function F3(a5, a6, a7) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    a7.length = a7;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
new F3(-65537, 255, v0);
FuzzerInjectionPoint(7);