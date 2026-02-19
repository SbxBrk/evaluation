
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(256, { maxByteLength: 3709 });
FuzzerInjectionPoint(2);
const v6 = new Uint16Array(v4);
FuzzerInjectionPoint(3);
v6.slice();
FuzzerInjectionPoint(4);