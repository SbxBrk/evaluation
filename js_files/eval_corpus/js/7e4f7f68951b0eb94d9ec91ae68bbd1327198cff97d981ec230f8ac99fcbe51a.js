
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [10000,2147483648,9007199254740990,13,6844,905804865,-22996,1073741823];
FuzzerInjectionPoint(2);
const v2 = ([-379.63557389864764,-9969.356563432724,1.7976931348623157e+308,7.635636502150863,1.0,-Infinity,1.075075513877374e+308]).toLocaleString();
FuzzerInjectionPoint(3);
const v4 = v2.substring(10);
FuzzerInjectionPoint(4);
delete v4[v2];
FuzzerInjectionPoint(5);
const v6 = { [v4]: v0 };
FuzzerInjectionPoint(6);