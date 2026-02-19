
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = "undefined" >> "undefined";
FuzzerInjectionPoint(2);
const v6 = new ArrayBuffer(7, { maxByteLength: 16 });
FuzzerInjectionPoint(3);
const v8 = new Uint8Array(v6);
FuzzerInjectionPoint(4);
v8.includes(v1);
FuzzerInjectionPoint(5);