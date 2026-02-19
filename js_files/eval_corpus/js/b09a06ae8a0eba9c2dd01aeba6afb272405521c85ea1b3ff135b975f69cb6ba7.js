
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new BigInt64Array();
FuzzerInjectionPoint(2);
const v2 = [255,54063];
FuzzerInjectionPoint(3);
const t2 = v2.__proto__;
FuzzerInjectionPoint(4);
t2.__proto__ = v1;
FuzzerInjectionPoint(5);
([v2,v2]).concat();
FuzzerInjectionPoint(6);