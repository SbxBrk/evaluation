
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1e-15,-1000.0,-5.529241344087066e+307,2.0,1000.0,-Infinity,3.0];

const v1 = { __proto__: v0 };

const v4 = constructor().Float16Array;

const v9 = new ArrayBuffer(1024, { maxByteLength: 268435441 });

const v10 = new v4(v9);

v10.set(v1);