
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = new ArrayBuffer(237, { maxByteLength: 1247228538 });
FuzzerInjectionPoint(2);
const v7 = new Float32Array(v6);
FuzzerInjectionPoint(3);
v7.constructor = Int8Array;
FuzzerInjectionPoint(4);
v7.slice();
FuzzerInjectionPoint(5);