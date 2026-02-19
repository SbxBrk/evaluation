
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = this.Float16Array;

const v3 = new t0(415);

const v5 = new Uint8ClampedArray();

const t3 = v5.constructor;

new t3(v3);