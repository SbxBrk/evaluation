
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-0.6126293775958462,-6.208629064463134,-852.291217614934,3.0,1.8979290281368417,2.220446049250313e-16,0.9745407265427479];

const v3 = constructor().Float16Array;

const v5 = new Float64Array(v1);

const v10 = new SharedArrayBuffer(2938, { maxByteLength: 1179478500 });

const v11 = new v3(v10);

v11.set(v5);