
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-379.63557389864764,-9969.356563432724,1.7976931348623157e+308,7.635636502150863,1.0,-Infinity,1.075075513877374e+308];
FuzzerInjectionPoint(2);
const v1 = { arguments: v0 };
FuzzerInjectionPoint(3);
const v3 = d8.serializer;
FuzzerInjectionPoint(4);
const t3 = v3.serialize;
FuzzerInjectionPoint(5);
v3.deserialize(t3(v1));
FuzzerInjectionPoint(6);