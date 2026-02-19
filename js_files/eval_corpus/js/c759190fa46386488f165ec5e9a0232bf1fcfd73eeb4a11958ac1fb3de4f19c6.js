
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2.2250738585072014e-308,-971523.0228818288,2.2250738585072014e-308,14071.873231372447,-1000000.0];
FuzzerInjectionPoint(2);
v0[3] = v0;
FuzzerInjectionPoint(3);
const v5 = new SharedArrayBuffer(491, { maxByteLength: 3721665499 });
FuzzerInjectionPoint(4);
const v7 = new Uint8ClampedArray(v5);
FuzzerInjectionPoint(5);
v7.set(v0);
FuzzerInjectionPoint(6);