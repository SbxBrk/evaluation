
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = [-3.830092368426607,2.2250738585072014e-308,9.655171756606679e+307,2.220446049250313e-16,1000.0] ** Uint16Array;
FuzzerInjectionPoint(2);
const v5 = new Uint8ClampedArray(14);
FuzzerInjectionPoint(3);
v5.indexOf(v4);
FuzzerInjectionPoint(4);