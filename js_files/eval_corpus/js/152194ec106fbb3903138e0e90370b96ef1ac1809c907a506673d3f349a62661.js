
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint16Array(1.5899601616694543);
FuzzerInjectionPoint(2);
v3.__proto__ = Uint8ClampedArray;
FuzzerInjectionPoint(3);
const v4 = [1073741824];
FuzzerInjectionPoint(4);
const v6 = [1.5899601616694543];
FuzzerInjectionPoint(5);
Reflect.apply(v4.includes, v3, v6);
FuzzerInjectionPoint(6);