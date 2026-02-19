
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [9.035992748350598,481.86716137815506,-3.4611806206531543,Infinity,-0.0];
FuzzerInjectionPoint(2);
v2.toString = 1000;
FuzzerInjectionPoint(3);
try { new Date(-1500104204, Date, v2); } catch (e) {}