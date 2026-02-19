
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = this.Intl.Locale;
FuzzerInjectionPoint(2);
v4.firstDayOfWeek = 938;
FuzzerInjectionPoint(3);
function f5() {
FuzzerInjectionPoint(4);
    return 938;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
Object.defineProperty(v4, "collation", { get: f5 });
FuzzerInjectionPoint(7);
v4.numeric = v4;
FuzzerInjectionPoint(8);
const v6 = new v4("object", v4);
FuzzerInjectionPoint(9);
const t8 = v6.constructor;
FuzzerInjectionPoint(10);
new t8(v6);
FuzzerInjectionPoint(11);