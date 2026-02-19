
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = this.Intl.Locale;
FuzzerInjectionPoint(2);
function f6() {
FuzzerInjectionPoint(3);
    return Uint8Array;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f7(a8) {
FuzzerInjectionPoint(6);
    return f7;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
Object.defineProperty(v5, "numeric", { configurable: true, enumerable: true, get: f6, set: f7 });
FuzzerInjectionPoint(9);
v5.firstDayOfWeek = 208;
FuzzerInjectionPoint(10);
const v9 = new v5("object", v5);
FuzzerInjectionPoint(11);
const t10 = v9.constructor;
FuzzerInjectionPoint(12);
new t10(v9);
FuzzerInjectionPoint(13);