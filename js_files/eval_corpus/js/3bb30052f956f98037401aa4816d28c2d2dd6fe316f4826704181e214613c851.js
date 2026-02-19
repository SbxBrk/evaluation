
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Array.isArray();
FuzzerInjectionPoint(2);
const v5 = this.Intl.Locale;
FuzzerInjectionPoint(3);
function f6() {
FuzzerInjectionPoint(4);
    return v1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
Object.defineProperty(v5, "collation", { get: f6 });
FuzzerInjectionPoint(7);
const v7 = new v5("object", v5);
FuzzerInjectionPoint(8);
v7.collations;
FuzzerInjectionPoint(9);