
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = constructor(constructor, 3, constructor, 650180230).Float16Array;

const v7 = { maxByteLength: 3400 };

try { v7(); } catch (e) {}

const v9 = new SharedArrayBuffer(3, v7);

const v10 = new v5(v9);

const t5 = v10.constructor;

new t5(v10);