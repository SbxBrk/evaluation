
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
const v1 = [-7360,-1342431764,4294967296];
FuzzerInjectionPoint(3);
v1.unshift(v0);
FuzzerInjectionPoint(4);
const v4 = { ...v1 };
FuzzerInjectionPoint(5);
v4.length = 2147483649;
FuzzerInjectionPoint(6);
Reflect.apply(([-2.2250738585072014e-308,-Infinity,1.0,-307490.610777393,139.19798184290335,-1.7976931348623157e+308,-7.631153457392741,-109198.14707211754]).includes, v4, v1);
FuzzerInjectionPoint(7);