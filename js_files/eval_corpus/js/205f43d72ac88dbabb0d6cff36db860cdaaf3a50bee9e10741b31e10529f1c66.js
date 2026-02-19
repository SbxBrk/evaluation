
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor("9007199254740990").Intl.NumberFormat;
FuzzerInjectionPoint(2);
const v6 = t0();
FuzzerInjectionPoint(3);
function f7(a8) {
FuzzerInjectionPoint(4);
    return "9007199254740990";
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v6.valueOf = f7;
FuzzerInjectionPoint(7);
v6.formatRange("8", v6);
FuzzerInjectionPoint(8);