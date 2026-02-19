
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Float32Array(3113);

v3[1883] = 3;

const t2 = this.Float16Array;

new t2(v3);