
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
const v5 = Symbol.toPrimitive;
FuzzerInjectionPoint(6);
v0[v5] = f1;
FuzzerInjectionPoint(7);
const v8 = constructor(v0, v5, Symbol).Intl;
FuzzerInjectionPoint(8);
function f9(a10) {
FuzzerInjectionPoint(9);
    return v8;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
v8.toString = f9;
FuzzerInjectionPoint(12);
v8.region = v8;
FuzzerInjectionPoint(13);
const v11 = v8.Locale;
FuzzerInjectionPoint(14);
try { new v11(v0, v8); } catch (e) {}
FuzzerInjectionPoint(15);