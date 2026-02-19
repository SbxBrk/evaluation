
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(1024, { maxByteLength: 4096 });
FuzzerInjectionPoint(2);
const v7 = new Uint16Array(v5);
FuzzerInjectionPoint(3);
v7.constructor = Float64Array;
FuzzerInjectionPoint(4);
v7.slice();
FuzzerInjectionPoint(5);