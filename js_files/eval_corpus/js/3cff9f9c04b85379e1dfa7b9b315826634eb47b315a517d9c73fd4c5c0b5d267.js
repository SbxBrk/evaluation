
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    const v3 = new SharedArrayBuffer(4096);
FuzzerInjectionPoint(3);
    new Int8Array(v3);
FuzzerInjectionPoint(4);
`;
FuzzerInjectionPoint(5);
new Int16Array(eval(v0));
FuzzerInjectionPoint(6);