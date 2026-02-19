
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.Float16Array;

const v4 = new Uint8Array(6);

const v9 = new SharedArrayBuffer(159, { maxByteLength: 536870889 });

Reflect.construct(v1, [v9]).set(v4);