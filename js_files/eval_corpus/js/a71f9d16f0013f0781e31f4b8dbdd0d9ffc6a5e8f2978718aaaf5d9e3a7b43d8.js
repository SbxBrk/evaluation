
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int16Array(3712);
FuzzerInjectionPoint(2);
const v3 = v2.join();
FuzzerInjectionPoint(3);
const v5 = ([-379.63557389864764,-9969.356563432724,1.7976931348623157e+308,7.635636502150863,1.0,-Infinity,1.075075513877374e+308]).toLocaleString();
FuzzerInjectionPoint(4);
JSON.stringify({ type: v5, [v3]: v3 });
FuzzerInjectionPoint(5);