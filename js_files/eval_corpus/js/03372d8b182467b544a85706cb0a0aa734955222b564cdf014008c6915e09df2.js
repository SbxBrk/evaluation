
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint8Array();
FuzzerInjectionPoint(2);
const v4 = new SharedArrayBuffer(3936);
FuzzerInjectionPoint(3);
const v6 = new Int32Array(v4);
FuzzerInjectionPoint(4);
const t3 = v1.constructor;
FuzzerInjectionPoint(5);
new t3(v6);
FuzzerInjectionPoint(6);