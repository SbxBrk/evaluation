
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = this.Intl.Locale;
FuzzerInjectionPoint(2);
const v4 = new t0("object");
FuzzerInjectionPoint(3);
function f5(a6, a7) {
FuzzerInjectionPoint(4);
    return f5;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f5[0] = v4;
FuzzerInjectionPoint(7);
([-379.63557389864764,-9969.356563432724,1.7976931348623157e+308,7.635636502150863,1.0,-Infinity,1.075075513877374e+308]).toLocaleString(f5);
FuzzerInjectionPoint(8);