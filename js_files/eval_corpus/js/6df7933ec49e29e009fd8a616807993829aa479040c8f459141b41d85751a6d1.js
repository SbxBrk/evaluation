
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-16787,-1098236850];
FuzzerInjectionPoint(2);
function F3(a5, a6) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    const v7 = a5.toString();
FuzzerInjectionPoint(5);
    const v8 = v7.fixed();
FuzzerInjectionPoint(6);
    ("-5")[v7];
FuzzerInjectionPoint(7);
    v8.substring(4);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F3(v2);
FuzzerInjectionPoint(10);