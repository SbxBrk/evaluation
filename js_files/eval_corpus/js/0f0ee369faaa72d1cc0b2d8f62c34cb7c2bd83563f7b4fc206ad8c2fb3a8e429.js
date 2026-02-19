
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(2);
    const v6 = new SharedArrayBuffer(1, { maxByteLength: 2671087546 });
FuzzerInjectionPoint(3);
    const v8 = new Uint8Array(v6);
FuzzerInjectionPoint(4);
    new Float64Array(v8);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);