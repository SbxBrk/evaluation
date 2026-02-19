
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-2.2250738585072014e-308,-515102.9807656269,Infinity,1000000000000.0,809151.0890603226,-0.0,-3.0];

v2[100] = 6;

v2.length = 129;

const v4 = new Int32Array(v2);

const t4 = this.Float16Array;

const v7 = new t4(v4);

v7[51] = v7;

v7.toSorted();