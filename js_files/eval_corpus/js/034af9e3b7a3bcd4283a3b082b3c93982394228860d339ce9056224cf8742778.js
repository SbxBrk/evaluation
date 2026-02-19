
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-8,-2,33463,25692,9459,268435440,6,4096,299576465,365836922];
FuzzerInjectionPoint(2);
const v5 = new SharedArrayBuffer(491, { maxByteLength: 3721665499 });
FuzzerInjectionPoint(3);
const v7 = new Uint8ClampedArray(v5);
FuzzerInjectionPoint(4);
v7.set(v0);
FuzzerInjectionPoint(5);