
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = this.Float16Array;

const v4 = new t0(11);

v4.fill(36519022);

v4.constructor = Float32Array;

v4.slice();