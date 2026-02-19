
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = { maxByteLength: 2949894046 };
FuzzerInjectionPoint(2);
let v3 = 1;
FuzzerInjectionPoint(3);
v3--;
FuzzerInjectionPoint(4);
const v5 = new SharedArrayBuffer(v3, v2);
FuzzerInjectionPoint(5);
const v7 = new Uint8ClampedArray(v5);
FuzzerInjectionPoint(6);
for (const v8 in v7) {
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);