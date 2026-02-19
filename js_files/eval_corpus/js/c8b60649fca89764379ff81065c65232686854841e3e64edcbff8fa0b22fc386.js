
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint8ClampedArray(Uint8ClampedArray);
FuzzerInjectionPoint(2);
const v2 = [-Infinity,-1000000000.0,2.220446049250313e-16,-1000000000000.0,-1e-15,NaN,-5.0,-0.0];
FuzzerInjectionPoint(3);
v2.__proto__ = v1;
FuzzerInjectionPoint(4);
Array(122).concat(v2);
FuzzerInjectionPoint(5);