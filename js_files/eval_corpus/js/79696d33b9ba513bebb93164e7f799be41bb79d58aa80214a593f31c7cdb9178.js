
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint8Array(197);
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    return 197;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f4.apply(225, v3);
FuzzerInjectionPoint(6);