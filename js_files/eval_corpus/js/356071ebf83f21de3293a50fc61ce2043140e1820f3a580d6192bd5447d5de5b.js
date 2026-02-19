
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(4008, { maxByteLength: 1684272087 });
FuzzerInjectionPoint(2);
const v6 = new Uint8Array(v4);
FuzzerInjectionPoint(3);
v6.fill();
FuzzerInjectionPoint(4);