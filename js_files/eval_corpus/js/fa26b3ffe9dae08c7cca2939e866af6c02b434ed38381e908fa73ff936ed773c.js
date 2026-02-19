
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(1453, { maxByteLength: 1453 });
FuzzerInjectionPoint(2);
const v6 = new Uint8Array(v4);
FuzzerInjectionPoint(3);
v6.set([-13,6,64170,-1057098033,9223372036854775807,-1,-6,-16367,-4294967297,65535]);
FuzzerInjectionPoint(4);