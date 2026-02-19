
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Array(12);
FuzzerInjectionPoint(2);
v3[0] = -146394.73238214257;
FuzzerInjectionPoint(3);
const v8 = new ArrayBuffer(3499, { maxByteLength: 65537 });
FuzzerInjectionPoint(4);
const v10 = new Float64Array(v8);
FuzzerInjectionPoint(5);
v10.set(v3);
FuzzerInjectionPoint(6);