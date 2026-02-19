
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(761323137);

const v3 = [256,1724494425,129,7,-22099,1024];

try { v3.splice(v2); } catch (e) {}

let v5 = undefined;

v5--;

const v9 = constructor(v5).Float16Array;

const v14 = new ArrayBuffer(1024, { maxByteLength: 268435441 });

const v15 = new v9(v14);

v15.lastIndexOf(v5);