
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new BigUint64Array();
FuzzerInjectionPoint(2);
const v3 = ([255,54063]).__proto__;
FuzzerInjectionPoint(3);
v3.__proto__ = v1;
FuzzerInjectionPoint(4);
const v4 = [2.220446049250313e-16];
FuzzerInjectionPoint(5);
Object.defineProperty(v4, 2889142382, { writable: true, enumerable: true, value: "p" });
FuzzerInjectionPoint(6);
Array(v3).concat(v4);
FuzzerInjectionPoint(7);