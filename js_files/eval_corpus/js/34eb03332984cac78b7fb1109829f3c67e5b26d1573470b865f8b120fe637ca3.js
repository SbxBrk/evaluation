
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-65536,1073741824,-33150,-1889411950,-199868982,-1771,4,-16,-9223372036854775808,-568427944];
FuzzerInjectionPoint(2);
const v1 = [1804851780,4006,-65537,-1073741824,0,6491,-4294967297,-2,51468,128];
FuzzerInjectionPoint(3);
v1.unshift(v0);
FuzzerInjectionPoint(4);
new Uint16Array(v1);
FuzzerInjectionPoint(5);