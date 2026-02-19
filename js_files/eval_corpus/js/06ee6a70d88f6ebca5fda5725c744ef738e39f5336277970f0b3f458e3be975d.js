
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i3 = 0, i4 = 2; i4; --i4) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v13 = new SharedArrayBuffer(10000);
FuzzerInjectionPoint(4);
const v14 = new Uint32Array(v13);
FuzzerInjectionPoint(5);
const v15 = new Uint8Array(v13);
FuzzerInjectionPoint(6);
v15.set(v14);
FuzzerInjectionPoint(7);