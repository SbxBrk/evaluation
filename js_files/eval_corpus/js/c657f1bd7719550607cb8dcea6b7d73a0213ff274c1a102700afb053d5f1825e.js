
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2 = [-1000000.0,-4.0];
FuzzerInjectionPoint(2);
const v3 = ++v2;
FuzzerInjectionPoint(3);
const v8 = new ArrayBuffer(211, { maxByteLength: 1024 });
FuzzerInjectionPoint(4);
const v10 = new Uint32Array(v8);
FuzzerInjectionPoint(5);
v10.lastIndexOf(v3);
FuzzerInjectionPoint(6);