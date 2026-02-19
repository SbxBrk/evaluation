
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(2);
    const v2 = new Uint32Array(13);
FuzzerInjectionPoint(3);
    const v7 = new SharedArrayBuffer(125, { maxByteLength: 125 });
FuzzerInjectionPoint(4);
    const v8 = new Uint32Array(v7);
FuzzerInjectionPoint(5);
    v8.set(v2);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);