
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(1453, { maxByteLength: 1453 });
FuzzerInjectionPoint(2);
const v6 = new Uint8Array(v4);
FuzzerInjectionPoint(3);
v6.set([9223372036854775807,536870888,9223372036854775807,4,-669815298,32572]);
FuzzerInjectionPoint(4);