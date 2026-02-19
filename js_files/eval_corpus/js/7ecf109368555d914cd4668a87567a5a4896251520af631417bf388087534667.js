
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = this.Intl.Locale;
FuzzerInjectionPoint(2);
function f5() {
FuzzerInjectionPoint(3);
    return Uint8Array;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f6(a7) {
FuzzerInjectionPoint(6);
    return a7;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
Object.defineProperty(v4, "numeric", { configurable: true, enumerable: true, get: f5, set: f6 });
FuzzerInjectionPoint(9);
const v8 = new v4("object", v4);
FuzzerInjectionPoint(10);
const t9 = v8.constructor;
FuzzerInjectionPoint(11);
new t9(v8);
FuzzerInjectionPoint(12);