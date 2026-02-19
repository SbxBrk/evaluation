
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 25; v0++) {
FuzzerInjectionPoint(2);
    const v5 = new SharedArrayBuffer(v0, { maxByteLength: 4096 });
FuzzerInjectionPoint(3);
    const v7 = new Uint16Array(v5);
FuzzerInjectionPoint(4);
    v7.copyWithin(5);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);