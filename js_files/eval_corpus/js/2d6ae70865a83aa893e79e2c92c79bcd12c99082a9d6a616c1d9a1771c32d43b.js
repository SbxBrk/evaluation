
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v2 = [Infinity,-2.220446049250313e-16,-1.7976931348623157e+308,0.13741403237493066,-4.0,Infinity,0.17244922337130042,-2.805609005668798e+307];
FuzzerInjectionPoint(4);
const v3 = [-1000000.0,0.0,0.08230692259550998,-1000000.0,-2.220446049250313e-16,8.717998558827848,-1.7976931348623157e+308,552805.6098406077,-2.220446049250313e-16,-3.0];
FuzzerInjectionPoint(5);
JSON.parse(JSON.stringify({ a: v2, 1289516400: v3 }), f0);
FuzzerInjectionPoint(6);