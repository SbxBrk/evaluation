
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 5; v0++) {
FuzzerInjectionPoint(2);
    const v3 = new Int8Array(3);
FuzzerInjectionPoint(3);
    const v9 = new SharedArrayBuffer(1453, { maxByteLength: 1453 });
FuzzerInjectionPoint(4);
    const v10 = new Uint8Array(v9);
FuzzerInjectionPoint(5);
    v10.set(v3);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);