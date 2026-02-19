
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = [-955253.7550065741];
FuzzerInjectionPoint(2);
const v1 = v0--;
FuzzerInjectionPoint(3);
const v6 = new ArrayBuffer(237, { maxByteLength: 1247228538 });
FuzzerInjectionPoint(4);
const v8 = new Uint32Array(v6);
FuzzerInjectionPoint(5);
v8.lastIndexOf(v1);
FuzzerInjectionPoint(6);