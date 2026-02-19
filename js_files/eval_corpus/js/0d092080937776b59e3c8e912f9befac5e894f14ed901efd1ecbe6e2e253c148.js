
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i3 = 0, i4 = 2; i4; --i4) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v15 = new SharedArrayBuffer(823, { maxByteLength: 65537 });
FuzzerInjectionPoint(4);
const v16 = new Uint32Array(v15);
FuzzerInjectionPoint(5);
const v17 = new Uint8Array(v15);
FuzzerInjectionPoint(6);
v17.set(v16);
FuzzerInjectionPoint(7);