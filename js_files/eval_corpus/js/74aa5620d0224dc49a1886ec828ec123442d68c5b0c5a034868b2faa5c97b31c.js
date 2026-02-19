
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(2);
const v1 = [33178,-1538714954,-536870912,288788482,-4096];
FuzzerInjectionPoint(3);
const v2 = [1,-2147483649,5,-10,23818,0,2147483649];
FuzzerInjectionPoint(4);
v2[1073741825] = v2;
FuzzerInjectionPoint(5);
Reflect.apply(v1.indexOf, v2, v0);
FuzzerInjectionPoint(6);