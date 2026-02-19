
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = constructor().Float16Array;

const v5 = new SharedArrayBuffer(48452);

const v6 = new v4(v5);

v6.fill();