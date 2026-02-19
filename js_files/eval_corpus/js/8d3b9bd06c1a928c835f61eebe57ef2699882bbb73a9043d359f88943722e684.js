
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [33178,-1538714954,-536870912,288788482,-4096];
FuzzerInjectionPoint(2);
const v1 = [1,-2147483649,5,-10,23818,0,2147483649];
FuzzerInjectionPoint(3);
Reflect.preventExtensions(v1);
FuzzerInjectionPoint(4);
Reflect.apply(v0.indexOf, v1, v1);
FuzzerInjectionPoint(5);