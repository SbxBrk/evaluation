
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor().Intl.Segmenter;
FuzzerInjectionPoint(2);
const v4 = new v3(v3, v3);
FuzzerInjectionPoint(3);
function f5() {
FuzzerInjectionPoint(4);
    return v3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f6(a7) {
FuzzerInjectionPoint(7);
    return a7;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(v4, "constructor", { configurable: true, get: f5, set: f6 });
FuzzerInjectionPoint(10);