
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [53896,2,16,536870887,2146392764,4294967297,-4294967295];
FuzzerInjectionPoint(2);
v0[2] = v0;
FuzzerInjectionPoint(3);
const v1 = [54984];
FuzzerInjectionPoint(4);
v0.concat(...v1, ...v1, ...v0, v1.flat());
FuzzerInjectionPoint(5);