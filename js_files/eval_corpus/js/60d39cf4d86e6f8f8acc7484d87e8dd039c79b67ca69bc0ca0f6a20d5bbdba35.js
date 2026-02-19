
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(125, { maxByteLength: 125 });
FuzzerInjectionPoint(2);
const v7 = new Int8Array(v4);
FuzzerInjectionPoint(3);
v7.constructor = Uint16Array;
FuzzerInjectionPoint(4);
v7.slice();
FuzzerInjectionPoint(5);