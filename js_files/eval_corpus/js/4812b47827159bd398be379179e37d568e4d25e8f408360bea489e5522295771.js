
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-9007199254740992];

const v4 = constructor().Float16Array;

const v9 = new ArrayBuffer(1024, { maxByteLength: 268435441 });

const v10 = new v4(v9);

v10.set(v1);

Float32Array.from(v10);