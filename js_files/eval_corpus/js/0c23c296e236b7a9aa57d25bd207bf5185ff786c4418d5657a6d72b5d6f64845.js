
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ("NaN").fontsize("NaN", "NaN", "NaN");
FuzzerInjectionPoint(2);
const v3 = constructor();
FuzzerInjectionPoint(3);
const v4 = v3.Intl;
FuzzerInjectionPoint(4);
const t3 = v4.ListFormat;
FuzzerInjectionPoint(5);
const v6 = new t3("NaN", v3, v3, "NaN", v4);
FuzzerInjectionPoint(6);
v6.formatToParts(v1);
FuzzerInjectionPoint(7);