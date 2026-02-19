
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 5; v0++) {
FuzzerInjectionPoint(2);
    const v6 = new SharedArrayBuffer(2164, { maxByteLength: 2164 });
FuzzerInjectionPoint(3);
    const v7 = new Uint8ClampedArray(v6);
FuzzerInjectionPoint(4);
    v7.lastIndexOf(v0);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);