
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    return a4;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f2[0] = "matchAll";
FuzzerInjectionPoint(5);
Object.defineProperty(f2, 1, { writable: true, value: "string" });
FuzzerInjectionPoint(6);
const v7 = constructor().Intl;
FuzzerInjectionPoint(7);
const t6 = v7.Segmenter;
FuzzerInjectionPoint(8);
const v9 = new t6("string", v7);
FuzzerInjectionPoint(9);
const t8 = v9.constructor;
FuzzerInjectionPoint(10);
new t8(f2);
FuzzerInjectionPoint(11);