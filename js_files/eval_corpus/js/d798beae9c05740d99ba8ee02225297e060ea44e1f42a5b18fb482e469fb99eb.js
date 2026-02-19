
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array([685333333,-65535,-677132365,54478,-128,-65536,9007199254740992,6,4294967295]);
FuzzerInjectionPoint(2);
const v8 = new ArrayBuffer(1022, { maxByteLength: 268435456 });
FuzzerInjectionPoint(3);
const v9 = new Int32Array(v8);
FuzzerInjectionPoint(4);
v9.set(v2);
FuzzerInjectionPoint(5);