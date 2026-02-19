
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-208040797,9,-63236];
FuzzerInjectionPoint(2);
const v6 = new SharedArrayBuffer(7, { maxByteLength: 173 });
FuzzerInjectionPoint(3);
const v8 = new Uint32Array(v6);
FuzzerInjectionPoint(4);
const v10 = new Float32Array(v6, v0, true);
FuzzerInjectionPoint(5);
v10.set(v8);
FuzzerInjectionPoint(6);