
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [987.4124471554649,1.491074767886439e+308,1000000.0,1000.0,8.876362594674851e+307,2.2250738585072014e-308];
FuzzerInjectionPoint(2);
const v2 = Array();
FuzzerInjectionPoint(3);
v2[9] = v0;
FuzzerInjectionPoint(4);
const v3 = { __proto__: v2 };
FuzzerInjectionPoint(5);
v3.toLocaleString(Array, v3, Array, v0);
FuzzerInjectionPoint(6);