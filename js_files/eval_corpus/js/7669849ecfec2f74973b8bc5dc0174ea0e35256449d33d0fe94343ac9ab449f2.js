
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Float64Array();
FuzzerInjectionPoint(2);
const t1 = ([255,54063]).__proto__;
FuzzerInjectionPoint(3);
t1.__proto__ = v1;
FuzzerInjectionPoint(4);
([-6,536870889]).concat();
FuzzerInjectionPoint(5);