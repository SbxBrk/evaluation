
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Int32Array.from("deleteProperty");
FuzzerInjectionPoint(2);
const v7 = new SharedArrayBuffer(3936, { maxByteLength: 2147483647 });
FuzzerInjectionPoint(3);
const v8 = new Int32Array(v7);
FuzzerInjectionPoint(4);
v8.set(v3);
FuzzerInjectionPoint(5);