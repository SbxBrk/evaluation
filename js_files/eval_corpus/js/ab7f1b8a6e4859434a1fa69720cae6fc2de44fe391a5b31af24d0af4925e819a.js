
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 5; v0++) {
FuzzerInjectionPoint(2);
    const v2 = new Float64Array(v0);
FuzzerInjectionPoint(3);
    const v7 = new SharedArrayBuffer(2938, { maxByteLength: 1179478500 });
FuzzerInjectionPoint(4);
    const v9 = new Uint8Array(v7);
FuzzerInjectionPoint(5);
    v9.set(v2);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);