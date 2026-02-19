
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = this.Float16Array;

const v3 = new t0();

v3.__proto__ = Uint32Array;

const v4 = [1073741824];

const v6 = [v3];

Reflect.apply(v4.includes, v3, v6);