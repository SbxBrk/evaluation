
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Set();
FuzzerInjectionPoint(2);
const v4 = new Proxy([4,1173984359,-65537,536870888,-37483,2147483647,2028191938], v1);
FuzzerInjectionPoint(3);
v4.indexOf();
FuzzerInjectionPoint(4);