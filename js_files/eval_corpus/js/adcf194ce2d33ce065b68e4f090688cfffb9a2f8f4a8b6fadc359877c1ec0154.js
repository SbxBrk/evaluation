
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = new F1();
FuzzerInjectionPoint(5);
v3[8] = Int8Array;
FuzzerInjectionPoint(6);
JSON.stringify(v3);
FuzzerInjectionPoint(7);