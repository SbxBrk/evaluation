
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int16Array([NaN,2.0,-1.2457484485599554e+308,-1000.0]);
FuzzerInjectionPoint(2);
([-379.63557389864764,-9969.356563432724,1.7976931348623157e+308,7.635636502150863,1.0,-Infinity,1.075075513877374e+308]).toLocaleString().replaceAll(v2);
FuzzerInjectionPoint(3);