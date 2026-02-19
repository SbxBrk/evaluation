
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-4096,-9223372036854775807];
FuzzerInjectionPoint(2);
const v3 = new Uint8ClampedArray(10);
FuzzerInjectionPoint(3);
const v4 = v3.join(10);
FuzzerInjectionPoint(4);
const v6 = new Int8Array();
FuzzerInjectionPoint(5);
v6.subarray(v0, v4);
FuzzerInjectionPoint(6);