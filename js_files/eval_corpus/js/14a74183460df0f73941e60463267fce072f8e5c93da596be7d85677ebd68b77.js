
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(4, { maxByteLength: 3634 });
FuzzerInjectionPoint(2);
const v7 = new Uint8Array(v5);
FuzzerInjectionPoint(3);
v7.lastIndexOf(1124160663);
FuzzerInjectionPoint(4);