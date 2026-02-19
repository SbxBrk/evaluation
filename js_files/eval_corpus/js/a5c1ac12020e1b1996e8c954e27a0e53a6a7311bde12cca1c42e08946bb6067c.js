
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [512,144248783,57355,2,4294967295];
FuzzerInjectionPoint(2);
const v3 = ([-379.63557389864764,-9969.356563432724,1.7976931348623157e+308,7.635636502150863,1.0,-Infinity,1.075075513877374e+308]).toLocaleString();
FuzzerInjectionPoint(3);
JSON.parse(JSON.stringify({ 536870889: -1.119937497920053e+308, h: v1, type: v3 }));
FuzzerInjectionPoint(4);