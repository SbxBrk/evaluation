
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int16Array(Int16Array);
FuzzerInjectionPoint(2);
let v2 = v1.indexOf(Int16Array, Int16Array);
FuzzerInjectionPoint(3);
v2++;
FuzzerInjectionPoint(4);
const v8 = new SharedArrayBuffer(4, { maxByteLength: 3679757271 });
FuzzerInjectionPoint(5);
const v10 = new Uint16Array(v8);
FuzzerInjectionPoint(6);
v10.lastIndexOf(v2);
FuzzerInjectionPoint(7);