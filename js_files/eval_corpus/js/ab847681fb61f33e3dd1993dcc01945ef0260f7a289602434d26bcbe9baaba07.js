
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor(58577).Float16Array;

const v5 = { maxByteLength: 58577 };

const v9 = new ArrayBuffer(211, { maxByteLength: 1024 });

const v11 = new Uint16Array(v9);

const v13 = new ArrayBuffer(1024, v5);

const v14 = new v3(v13);

v14.set(v11);