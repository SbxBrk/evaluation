
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor(Int8Array, constructor).Float16Array;

const v8 = new ArrayBuffer(1024, { maxByteLength: 268435441 });

const v9 = new v3(v8);

v9[231] = v9;

const v12 = new Proxy(Int8Array, {});

const v13 = new v12(v8);

v13.set(v9);