
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 5; v0++) {
FuzzerInjectionPoint(2);
    const v5 = new SharedArrayBuffer(491, { maxByteLength: 3721665499 });
FuzzerInjectionPoint(3);
    const v7 = new Uint8ClampedArray(v5);
FuzzerInjectionPoint(4);
    v7.includes(v0);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);