
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([-379.63557389864764,-9969.356563432724,1.7976931348623157e+308,7.635636502150863,1.0,-Infinity,1.075075513877374e+308]).toLocaleString();
FuzzerInjectionPoint(2);
const v2 = [0.540067109572975,1000000000000.0,5.0,1000000.0,-3.0,-2.220446049250313e-16,0.0];
FuzzerInjectionPoint(3);
try {
FuzzerInjectionPoint(4);
    v2.toSorted(v1);
FuzzerInjectionPoint(5);
} catch(e4) {
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
gc();
FuzzerInjectionPoint(8);