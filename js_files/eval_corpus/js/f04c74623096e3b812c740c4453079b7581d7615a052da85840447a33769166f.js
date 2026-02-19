
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new SharedArrayBuffer(3936);
FuzzerInjectionPoint(2);
const v4 = new Uint8Array(v3);
FuzzerInjectionPoint(3);
const v6 = new Int16Array();
FuzzerInjectionPoint(4);
const t3 = v6.constructor;
FuzzerInjectionPoint(5);
new t3(v4);
FuzzerInjectionPoint(6);