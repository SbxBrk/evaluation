
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(127);
FuzzerInjectionPoint(2);
const t1 = ([255,54063]).__proto__;
FuzzerInjectionPoint(3);
t1.__proto__ = v2;
FuzzerInjectionPoint(4);
const v5 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(5);
Object.defineProperty(v5, 82, { writable: true, enumerable: true, value: v5 });
FuzzerInjectionPoint(6);
v5.concat();
FuzzerInjectionPoint(7);