
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.7284011768201828,-1000000.0,0.035274165649744726,276392.70502625196,-2.2250738585072014e-308,-Infinity];
FuzzerInjectionPoint(2);
const t1 = [-1.7976931348623157e+308,-3.9691683430800033,-5.0,-2.2250738585072014e-308];
FuzzerInjectionPoint(3);
const v2 = delete t1[v0];
FuzzerInjectionPoint(4);
const v4 = d8.serializer;
FuzzerInjectionPoint(5);
const t4 = v2.constructor;
FuzzerInjectionPoint(6);
const v6 = new t4(v4);
FuzzerInjectionPoint(7);
v4.serialize(v6);
FuzzerInjectionPoint(8);