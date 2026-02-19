
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = /Fxa\nb\bcLGd(?!\1(a\1)\1)\1/sgiy;
FuzzerInjectionPoint(2);
function f3(a4, a5) {
FuzzerInjectionPoint(3);
    return a4;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v7 = Symbol.toPrimitive;
FuzzerInjectionPoint(6);
v2[v7] = f3;
FuzzerInjectionPoint(7);
const v10 = constructor(constructor, v7).Intl;
FuzzerInjectionPoint(8);
v10.region = 128;
FuzzerInjectionPoint(9);
v10.script = "imul";
FuzzerInjectionPoint(10);
const t9 = v10.Locale;
FuzzerInjectionPoint(11);
const v12 = new t9(v2, v10);
FuzzerInjectionPoint(12);
v12.minimize(v12, Symbol, Symbol, v10);
FuzzerInjectionPoint(13);