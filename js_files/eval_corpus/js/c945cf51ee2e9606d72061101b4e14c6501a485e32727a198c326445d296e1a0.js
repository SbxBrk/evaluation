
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
v1[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(6);
const v8 = constructor();
FuzzerInjectionPoint(7);
function f9(a10) {
FuzzerInjectionPoint(8);
    return 128n;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
v8.toString = f9;
FuzzerInjectionPoint(11);
const v11 = v8.Intl;
FuzzerInjectionPoint(12);
v11.firstDayOfWeek = v8;
FuzzerInjectionPoint(13);
const t12 = v11.Locale;
FuzzerInjectionPoint(14);
new t12(v1, v11);
FuzzerInjectionPoint(15);