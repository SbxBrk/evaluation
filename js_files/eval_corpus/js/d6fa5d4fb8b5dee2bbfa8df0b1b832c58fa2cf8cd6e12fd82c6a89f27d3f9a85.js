
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int16Array(Int16Array, Int16Array, Int16Array);
FuzzerInjectionPoint(2);
let v2 = v1.indexOf();
FuzzerInjectionPoint(3);
v2++;
FuzzerInjectionPoint(4);
const v7 = new SharedArrayBuffer(3679757271, { maxByteLength: 3679757271 });
FuzzerInjectionPoint(5);
const v9 = new Uint16Array(v7);
FuzzerInjectionPoint(6);
v9.lastIndexOf(v2);
FuzzerInjectionPoint(7);