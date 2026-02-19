
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [9007199254740990,27850,-4294967295,5058,-2147483648,64,-17622,45047,8259];
FuzzerInjectionPoint(2);
const v2 = ([-379.63557389864764,-9969.356563432724,1.7976931348623157e+308,7.635636502150863,1.0,-Infinity,1.075075513877374e+308]).toLocaleString();
FuzzerInjectionPoint(3);
JSON.parse(JSON.stringify({ [v0]: v2 }));
FuzzerInjectionPoint(4);