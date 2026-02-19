
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([-379.63557389864764,-9969.356563432724,1.7976931348623157e+308,7.635636502150863,1.0,-Infinity,1.075075513877374e+308]).toLocaleString();
FuzzerInjectionPoint(2);
const v3 = v1.substring(10);
FuzzerInjectionPoint(3);
delete v3[v1];
FuzzerInjectionPoint(4);
const v5 = [511777241];
FuzzerInjectionPoint(5);
try { v5.flatMap(v3); } catch (e) {}
FuzzerInjectionPoint(6);