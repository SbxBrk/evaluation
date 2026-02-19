
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int16Array(128);
FuzzerInjectionPoint(2);
const v4 = v2["sort"]();
FuzzerInjectionPoint(3);
const v9 = new SharedArrayBuffer(1205, { maxByteLength: 389533262 });
FuzzerInjectionPoint(4);
const v11 = new Int8Array(v9);
FuzzerInjectionPoint(5);
v11.set(v4);
FuzzerInjectionPoint(6);