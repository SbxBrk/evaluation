
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    Array.fromAsync().then(Uint8Array, Array);
FuzzerInjectionPoint(3);
`;
FuzzerInjectionPoint(4);
eval(v0);
FuzzerInjectionPoint(5);