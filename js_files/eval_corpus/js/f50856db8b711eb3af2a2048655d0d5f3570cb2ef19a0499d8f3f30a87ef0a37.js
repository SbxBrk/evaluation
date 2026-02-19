
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Object.defineProperty(F1, "localeMatcher", { enumerable: true, value: F1 });
FuzzerInjectionPoint(5);
const v8 = constructor(constructor).Intl.Segmenter;
FuzzerInjectionPoint(6);
try { new v8(268435440, F1); } catch (e) {}
FuzzerInjectionPoint(7);