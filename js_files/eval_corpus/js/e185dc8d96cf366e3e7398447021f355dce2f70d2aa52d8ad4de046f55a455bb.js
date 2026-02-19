
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-7360,-1342431764,4294967296];
FuzzerInjectionPoint(2);
v0[0] = v0;
FuzzerInjectionPoint(3);
const v2 = { ...v0 };
FuzzerInjectionPoint(4);
v2.length = 2147483649;
FuzzerInjectionPoint(5);
const v3 = [-2.2250738585072014e-308,-Infinity,1.0,-307490.610777393,139.19798184290335,-1.7976931348623157e+308,-7.631153457392741,-109198.14707211754];
FuzzerInjectionPoint(6);
Reflect.preventExtensions(v2);
FuzzerInjectionPoint(7);
Reflect.apply(v3.includes, v2, v0);
FuzzerInjectionPoint(8);