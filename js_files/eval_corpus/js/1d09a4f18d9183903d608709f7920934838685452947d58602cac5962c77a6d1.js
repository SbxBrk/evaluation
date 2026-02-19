
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    return 0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3(a4) {
FuzzerInjectionPoint(5);
    return f3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Object.defineProperty(Int8Array, "days", { configurable: true, enumerable: true, get: f2, set: f3 });
FuzzerInjectionPoint(8);
const v8 = constructor().Intl.DurationFormat;
FuzzerInjectionPoint(9);
const v9 = new v8(v8, v8, Int8Array, f3);
FuzzerInjectionPoint(10);
v9.formatToParts(Int8Array);
FuzzerInjectionPoint(11);