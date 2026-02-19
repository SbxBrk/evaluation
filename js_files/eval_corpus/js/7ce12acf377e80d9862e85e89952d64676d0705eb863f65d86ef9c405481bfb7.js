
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
v2[Symbol.toPrimitive] = f3;
FuzzerInjectionPoint(6);
const v10 = constructor().Intl;
FuzzerInjectionPoint(7);
v10.region = 128;
FuzzerInjectionPoint(8);
v10.script = "imul";
FuzzerInjectionPoint(9);
const t8 = v10.Locale;
FuzzerInjectionPoint(10);
const v12 = new t8(v2, v10);
FuzzerInjectionPoint(11);
v12.getNumberingSystems(v12);
FuzzerInjectionPoint(12);