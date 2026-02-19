
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = new F0();
FuzzerInjectionPoint(5);
const v5 = Array(17601);
FuzzerInjectionPoint(6);
v5[41] = v2;
FuzzerInjectionPoint(7);
JSON.stringify(v5);
FuzzerInjectionPoint(8);