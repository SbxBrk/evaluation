
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(Worker, { maxByteLength: 3064346285 });

const v6 = new Uint8Array(v4);

v6.reverse();