
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = [120674745,1661376445,483283725,9223372036854775807,-5,-65537,2147483649,-56644,-65537,860896762];
FuzzerInjectionPoint(2);
const v2 = (v0++).toString();
FuzzerInjectionPoint(3);
const t2 = constructor().Intl.RelativeTimeFormat;
FuzzerInjectionPoint(4);
new t2(v2);
FuzzerInjectionPoint(5);