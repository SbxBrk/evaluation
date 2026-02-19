
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [9223372036854775807n];

const v4 = constructor().Float16Array;

const v9 = new SharedArrayBuffer(9, { maxByteLength: 1024 });

const v10 = new v4(v9);

try { v10.set(v1); } catch (e) {}