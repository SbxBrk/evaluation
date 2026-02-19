
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /Fxa\nb\bcLGd(?!\1(a\1)\1)\1/sgiy;
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    return a3;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v6 = Symbol.toPrimitive;
FuzzerInjectionPoint(6);
v1[v6] = f2;
FuzzerInjectionPoint(7);
const v9 = constructor(v1, constructor).Intl;
FuzzerInjectionPoint(8);
v9.script = "imul";
FuzzerInjectionPoint(9);
const t8 = v9.Locale;
FuzzerInjectionPoint(10);
const v11 = new t8(v1, v9);
FuzzerInjectionPoint(11);
v11.minimize(v6, v11, v11, f2, v11);
FuzzerInjectionPoint(12);