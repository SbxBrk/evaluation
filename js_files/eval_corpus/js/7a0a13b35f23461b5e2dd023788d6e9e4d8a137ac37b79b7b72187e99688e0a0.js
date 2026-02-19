
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-2.2250738585072014e-308,-515102.9807656269,Infinity,1000000000000.0,809151.0890603226,-0.0,-3.0];

v2.length = 129;

const v4 = new Int32Array(v2);

const t3 = this.Float16Array;

const v7 = new t3(v4);

function f8() {

    return "-162558082";

}

Object.defineProperty(v7, "valueOf", { writable: true, configurable: true, enumerable: true, value: f8 });

v7[51] = v7;

v7.toSorted();