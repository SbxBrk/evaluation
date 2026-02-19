
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Uint16Array - Uint16Array;
FuzzerInjectionPoint(2);
const v2 = [-7360,-1342431764,4294967296];
FuzzerInjectionPoint(3);
v2[0] = v1;
FuzzerInjectionPoint(4);
const v4 = { ...v2 };
FuzzerInjectionPoint(5);
v4.length = 2147483649;
FuzzerInjectionPoint(6);
const v5 = [-2.2250738585072014e-308,-Infinity,1.0,-307490.610777393,139.19798184290335,-1.7976931348623157e+308,-7.631153457392741,-109198.14707211754];
FuzzerInjectionPoint(7);
Reflect.preventExtensions(v4);
FuzzerInjectionPoint(8);
Reflect.apply(v5.includes, v4, v2);
FuzzerInjectionPoint(9);