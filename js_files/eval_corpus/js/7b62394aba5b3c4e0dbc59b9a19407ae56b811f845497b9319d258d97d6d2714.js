
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [2.0,0.10902179727929118,-9.453220237815431e+307,1.158932377720401e+307,4.0,839426.2335999038,-2.220446049250313e-16,0.17422560225957207,Infinity];
FuzzerInjectionPoint(2);
v1.maximumFractionDigits = 64;
FuzzerInjectionPoint(3);
v1.toLocaleString(-268435456, v1);
FuzzerInjectionPoint(4);