
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array(2);
FuzzerInjectionPoint(2);
const v3 = /Fxa\nb\bcLGd(?!\1(a\1)\1)\1/sgiy;
FuzzerInjectionPoint(3);
function f4(a5, a6) {
FuzzerInjectionPoint(4);
    return a5;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v3[Symbol.toPrimitive] = f4;
FuzzerInjectionPoint(7);
const v11 = constructor().Intl;
FuzzerInjectionPoint(8);
v11.region = v2;
FuzzerInjectionPoint(9);
const v12 = v11.Locale;
FuzzerInjectionPoint(10);
try { new v12(v3, v11); } catch (e) {}
FuzzerInjectionPoint(11);