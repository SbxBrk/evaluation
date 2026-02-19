
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [53896,2,16,536870887,2146392764,4294967297,-4294967295];
FuzzerInjectionPoint(2);
const v2 = [54984];
FuzzerInjectionPoint(3);
v2[Symbol.isConcatSpreadable] = null;
FuzzerInjectionPoint(4);
v1.concat(v2);
FuzzerInjectionPoint(5);