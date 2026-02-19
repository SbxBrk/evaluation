
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    return a2;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Object.defineProperty(f1, 1, { writable: true, value: "string" });
FuzzerInjectionPoint(5);
const v7 = constructor().Intl.Segmenter;
FuzzerInjectionPoint(6);
const v8 = new v7(v7);
FuzzerInjectionPoint(7);
const t6 = v8.constructor;
FuzzerInjectionPoint(8);
new t6(f1);
FuzzerInjectionPoint(9);