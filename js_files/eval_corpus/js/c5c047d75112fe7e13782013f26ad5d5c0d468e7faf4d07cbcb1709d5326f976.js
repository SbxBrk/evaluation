
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = this.Intl;
FuzzerInjectionPoint(2);
const v4 = v3.DurationFormat;
FuzzerInjectionPoint(3);
const v5 = new v4(938, v4);
FuzzerInjectionPoint(4);
const v6 = v3.Locale;
FuzzerInjectionPoint(5);
v6.firstDayOfWeek = 938;
FuzzerInjectionPoint(6);
function f7() {
FuzzerInjectionPoint(7);
    return 938;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(v6, "collation", { get: f7 });
FuzzerInjectionPoint(10);
v6.numeric = v6;
FuzzerInjectionPoint(11);
const v8 = new v6("object", v6);
FuzzerInjectionPoint(12);
const v9 = v8.toString();
FuzzerInjectionPoint(13);
v5.constructor.supportedLocalesOf(v9);
FuzzerInjectionPoint(14);