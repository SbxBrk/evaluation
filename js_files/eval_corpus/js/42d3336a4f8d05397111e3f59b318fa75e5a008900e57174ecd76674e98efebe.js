
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = String.fromCodePoint(9);
FuzzerInjectionPoint(2);
try {
FuzzerInjectionPoint(3);
    JSON.parse(v2);
FuzzerInjectionPoint(4);
} catch(e5) {
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);