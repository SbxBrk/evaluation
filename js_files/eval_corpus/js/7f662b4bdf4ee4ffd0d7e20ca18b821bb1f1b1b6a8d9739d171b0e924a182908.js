
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int8Array(3);
FuzzerInjectionPoint(2);
const v3 = [v2];
FuzzerInjectionPoint(3);
function f5() {
FuzzerInjectionPoint(4);
    return Int8Array;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
JSON.parse(JSON.stringify(v3), f5);
FuzzerInjectionPoint(7);