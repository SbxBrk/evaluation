
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /(?:a+)+(a\1)/musiy.ignoreCase;
FuzzerInjectionPoint(2);
const v5 = "boolean" + -Infinity;
FuzzerInjectionPoint(3);
const v7 = this.Intl.Locale;
FuzzerInjectionPoint(4);
v7.script = v1;
FuzzerInjectionPoint(5);
function f8() {
FuzzerInjectionPoint(6);
    return v5;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f9(a10) {
FuzzerInjectionPoint(9);
    return a10;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
Object.defineProperty(v7, "numberingSystem", { get: f8, set: f9 });
FuzzerInjectionPoint(12);
new v7(v5, v7);
FuzzerInjectionPoint(13);