
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [Infinity,-2.220446049250313e-16,-1.7976931348623157e+308,0.13741403237493066,-4.0,Infinity,0.17244922337130042,-2.805609005668798e+307];
FuzzerInjectionPoint(2);
const v1 = v0.with(v0, v0);
FuzzerInjectionPoint(3);
JSON.parse(JSON.stringify({ b: v1 }));
FuzzerInjectionPoint(4);