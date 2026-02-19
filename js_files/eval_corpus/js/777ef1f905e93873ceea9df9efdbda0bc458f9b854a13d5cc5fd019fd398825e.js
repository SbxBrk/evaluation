
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.0,-1000000.0,-474723.9795000049,2.2250738585072014e-308,NaN,0.6572355225888626,-9.365079173695527,1.7976931348623157e+308,1.1368845046196156e+308,0.10315356274560517];
FuzzerInjectionPoint(2);
const v3 = Array(122);
FuzzerInjectionPoint(3);
const v4 = { __proto__: v3 };
FuzzerInjectionPoint(4);
v4[26] = v0;
FuzzerInjectionPoint(5);
v4.toLocaleString();
FuzzerInjectionPoint(6);