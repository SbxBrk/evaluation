
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Array.fromAsync().then(Uint8Array, Array);
FuzzerInjectionPoint(2);
new Int8Array(1347059901);
FuzzerInjectionPoint(3);