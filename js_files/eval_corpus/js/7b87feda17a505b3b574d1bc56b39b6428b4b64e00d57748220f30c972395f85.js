
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = "boolean" + -Infinity;
FuzzerInjectionPoint(2);
const v5 = this.Intl.Locale;
FuzzerInjectionPoint(3);
function f6() {
FuzzerInjectionPoint(4);
    return v3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f7(a8) {
FuzzerInjectionPoint(7);
    return a8;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(v5, "numberingSystem", { get: f6, set: f7 });
FuzzerInjectionPoint(10);
const v9 = new v5(v3, v5);
FuzzerInjectionPoint(11);
const t10 = v9.constructor;
FuzzerInjectionPoint(12);
new t10(v9);
FuzzerInjectionPoint(13);