
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = this.Intl;
FuzzerInjectionPoint(2);
const v5 = v4.DurationFormat;
FuzzerInjectionPoint(3);
const v6 = new v5(v5);
FuzzerInjectionPoint(4);
const v7 = v4.Locale;
FuzzerInjectionPoint(5);
v7.calendar = 1024;
FuzzerInjectionPoint(6);
v7.firstDayOfWeek = 938;
FuzzerInjectionPoint(7);
function f8() {
FuzzerInjectionPoint(8);
    return 938;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
Object.defineProperty(v7, "collation", { get: f8 });
FuzzerInjectionPoint(11);
const v9 = new v7("object", v7);
FuzzerInjectionPoint(12);
v6.constructor.supportedLocalesOf(v9);
FuzzerInjectionPoint(13);