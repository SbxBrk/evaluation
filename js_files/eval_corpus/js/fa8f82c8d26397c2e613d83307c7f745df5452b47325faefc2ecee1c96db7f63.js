
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(3113);

v2[1883] = v2;

const t2 = this.Float16Array;

new t2(v2);