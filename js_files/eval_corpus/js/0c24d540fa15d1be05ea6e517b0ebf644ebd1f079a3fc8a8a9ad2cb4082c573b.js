
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(3499, { maxByteLength: 65537 });
FuzzerInjectionPoint(2);
const v6 = new Float64Array(v4);
FuzzerInjectionPoint(3);
v6[235] = v6;
FuzzerInjectionPoint(4);
new Int32Array(v6);
FuzzerInjectionPoint(5);