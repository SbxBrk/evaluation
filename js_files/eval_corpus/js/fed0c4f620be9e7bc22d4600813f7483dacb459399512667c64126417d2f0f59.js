
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array();
FuzzerInjectionPoint(2);
v2[103] = 3;
FuzzerInjectionPoint(3);
function F3(a5, a6, a7, a8) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    Object.values(v2);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F3(F3, 3, 3, v2);
FuzzerInjectionPoint(8);