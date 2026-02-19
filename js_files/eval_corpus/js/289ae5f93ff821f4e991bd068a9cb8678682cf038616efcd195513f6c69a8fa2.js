
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = String.fromCodePoint(9, 13, 13);
FuzzerInjectionPoint(2);
try {
FuzzerInjectionPoint(3);
    JSON.parse(v3);
FuzzerInjectionPoint(4);
} catch(e6) {
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);