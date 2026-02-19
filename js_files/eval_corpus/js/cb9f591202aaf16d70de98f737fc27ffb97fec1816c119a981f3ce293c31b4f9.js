
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /Fxa\nb\bcLGd(?!\1(a\1)\1)\1/sgiy;
FuzzerInjectionPoint(2);
function f1(a2) {
FuzzerInjectionPoint(3);
    return f1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f3(a4, a5) {
FuzzerInjectionPoint(6);
    return a4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
v0[Symbol.toPrimitive] = f3;
FuzzerInjectionPoint(9);
const v10 = constructor().Intl;
FuzzerInjectionPoint(10);
function f11(a12, a13) {
FuzzerInjectionPoint(11);
    return f1;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
v10[Symbol.toPrimitive] = f11;
FuzzerInjectionPoint(14);
v10.language = v10;
FuzzerInjectionPoint(15);
const v15 = v10.Locale;
FuzzerInjectionPoint(16);
try { new v15(v0, v10); } catch (e) {}
FuzzerInjectionPoint(17);