
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(233, { maxByteLength: 1697768769 });

const v6 = new Int32Array(v4);

const v8 = this.Float16Array;

const v9 = new v8(v8, 233, v4, v8);

const t4 = v9.constructor;

new t4(v6);