
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([-2,723130434,16,10000,1841406538,64,-59550,27532,4096,44435]).flat();

const v4 = this.Float16Array;

const v8 = new SharedArrayBuffer(491, { maxByteLength: 3721665499 });

const v9 = new v4(v8);

v9.set(v1);