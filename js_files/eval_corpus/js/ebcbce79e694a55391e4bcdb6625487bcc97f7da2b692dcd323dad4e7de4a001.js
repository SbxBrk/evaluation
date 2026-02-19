
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor().Float16Array;

const v3 = new t0();

const v5 = ([255,54063]).__proto__;

v5.__proto__ = v3;

const v6 = [2.220446049250313e-16];

Object.defineProperty(v6, 2889142382, { writable: true, enumerable: true, value: "p" });

v5.concat(v6);