
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [49673,-4096,1024,-65537,-324827758,4294967297,-9223372036854775807];
FuzzerInjectionPoint(2);
const v4 = { maxByteLength: 38721.29611928039 };
FuzzerInjectionPoint(3);
const v6 = new Float32Array(v0);
FuzzerInjectionPoint(4);
const v8 = new ArrayBuffer(129, v4);
FuzzerInjectionPoint(5);
const v9 = new Uint32Array(v8);
FuzzerInjectionPoint(6);
v9.set(v6);
FuzzerInjectionPoint(7);