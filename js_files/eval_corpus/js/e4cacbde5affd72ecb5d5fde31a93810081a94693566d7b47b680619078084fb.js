
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-2.2250738585072014e-308,-515102.9807656269,Infinity,1000000000000.0,809151.0890603226,-0.0,-3.0];
FuzzerInjectionPoint(2);
v1.length = 129;
FuzzerInjectionPoint(3);
const v3 = new Int32Array(v1);
FuzzerInjectionPoint(4);
v3["sort"]();
FuzzerInjectionPoint(5);