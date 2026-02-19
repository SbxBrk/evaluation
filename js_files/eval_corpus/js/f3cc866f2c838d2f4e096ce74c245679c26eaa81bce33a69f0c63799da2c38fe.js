
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(257, { maxByteLength: 2018 });
FuzzerInjectionPoint(2);
const v6 = new Int32Array(v4);
FuzzerInjectionPoint(3);
for (let i9 = 0, i10 = 10; i10; i10--) {
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
new Uint8ClampedArray(v6);
FuzzerInjectionPoint(6);