
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint8ClampedArray();

Int16Array <<= Int16Array;

Object.defineProperty(Int32Array, 1, { configurable: true, enumerable: true, value: v1 });

const t3 = constructor(v1, Int32Array).Float16Array;

const v7 = new t3(Int32Array);

v7.includes(Int16Array);