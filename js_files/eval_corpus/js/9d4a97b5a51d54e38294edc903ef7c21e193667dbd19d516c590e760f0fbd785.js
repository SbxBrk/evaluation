
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(129);
FuzzerInjectionPoint(2);
const v3 = /Fxa\nb\bcLGd(?!\1(a\1)\1)\1/sgiy;
FuzzerInjectionPoint(3);
function f4(a5, a6) {
FuzzerInjectionPoint(4);
    return a5;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v8 = Symbol.toPrimitive;
FuzzerInjectionPoint(7);
v3[v8] = f4;
FuzzerInjectionPoint(8);
const v11 = constructor(v8, constructor, 129).Intl;
FuzzerInjectionPoint(9);
v11.firstDayOfWeek = v2;
FuzzerInjectionPoint(10);
const v12 = v11.Locale;
FuzzerInjectionPoint(11);
try { new v12(v3, v11); } catch (e) {}
FuzzerInjectionPoint(12);