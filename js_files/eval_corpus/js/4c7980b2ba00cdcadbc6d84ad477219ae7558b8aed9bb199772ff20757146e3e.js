
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-5.0,1.577901095797229e+308,-1.0,1.7976931348623157e+308];

const t1 = this.Float16Array;

const v3 = new t1(v0);

new Float32Array(v3);