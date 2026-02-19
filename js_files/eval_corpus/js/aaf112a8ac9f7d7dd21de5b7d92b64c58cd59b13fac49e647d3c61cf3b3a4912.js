
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = this.Intl;
FuzzerInjectionPoint(2);
const v4 = v3.Segmenter;
FuzzerInjectionPoint(3);
const v5 = v3.Locale;
FuzzerInjectionPoint(4);
v5.firstDayOfWeek = 938;
FuzzerInjectionPoint(5);
function f6() {
FuzzerInjectionPoint(6);
    return 938;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
Object.defineProperty(v5, "collation", { get: f6 });
FuzzerInjectionPoint(9);
v5.numeric = v5;
FuzzerInjectionPoint(10);
const v7 = new v5("object", v5);
FuzzerInjectionPoint(11);
new v4(v7);
FuzzerInjectionPoint(12);