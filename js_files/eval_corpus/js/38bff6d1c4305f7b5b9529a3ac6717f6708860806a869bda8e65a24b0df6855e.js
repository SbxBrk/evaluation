
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    return -373590337;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3(a4) {
FuzzerInjectionPoint(5);
    return a4;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Object.defineProperty(Int8Array, "seconds", { configurable: true, enumerable: true, get: f2, set: f3 });
FuzzerInjectionPoint(8);
const v7 = constructor().Intl;
FuzzerInjectionPoint(9);
const v8 = v7.DurationFormat;
FuzzerInjectionPoint(10);
const v9 = new v8(v8, v7, f2);
FuzzerInjectionPoint(11);
v9.formatToParts(Int8Array);
FuzzerInjectionPoint(12);