
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    return a2;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = {};
FuzzerInjectionPoint(5);
v3.toJSON = Array;
FuzzerInjectionPoint(6);
JSON.parse(JSON.stringify(v3), f1);
FuzzerInjectionPoint(7);