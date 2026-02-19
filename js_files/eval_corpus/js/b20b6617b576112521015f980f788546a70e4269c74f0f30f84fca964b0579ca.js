
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
eval("");
FuzzerInjectionPoint(2);
const v5 = `source${-4294967296}isExtensible${eval}number`;
FuzzerInjectionPoint(3);
try {
FuzzerInjectionPoint(4);
    eval(v5);
FuzzerInjectionPoint(5);
} catch(e7) {
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);