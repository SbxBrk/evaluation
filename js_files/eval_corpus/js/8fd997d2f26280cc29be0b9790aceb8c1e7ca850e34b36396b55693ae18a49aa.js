
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigUint64Array(1922);
FuzzerInjectionPoint(2);
let v4 = [65537,1,257,256,-12,65537,-2147483649,65537,5,37837];
FuzzerInjectionPoint(3);
[v4,Date] = v4;
FuzzerInjectionPoint(4);
v2["filter"](Date.constructor);
FuzzerInjectionPoint(5);