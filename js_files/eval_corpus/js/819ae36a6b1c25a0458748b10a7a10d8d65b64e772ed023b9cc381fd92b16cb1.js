
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /Fxa\nb\bcLGd(?!\1(a\1)\1)\1/sgiy;
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    return a2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v0[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(6);
const v9 = constructor().Intl.Locale;
FuzzerInjectionPoint(7);
const v10 = v9.prototype;
FuzzerInjectionPoint(8);
try { new v9(v0, v10); } catch (e) {}
FuzzerInjectionPoint(9);