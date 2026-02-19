
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-16787,-1098236850];
FuzzerInjectionPoint(2);
function F2(a4, a5) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    a4.toString().fixed().substring(4, a4);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
new F2(v1);
FuzzerInjectionPoint(7);