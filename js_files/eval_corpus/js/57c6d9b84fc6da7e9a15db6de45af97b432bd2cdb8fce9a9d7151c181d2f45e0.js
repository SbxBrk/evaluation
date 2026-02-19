
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Int16Array.length;
FuzzerInjectionPoint(2);
function f3(a4, a5) {
FuzzerInjectionPoint(3);
    return 129;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Uint8Array.fractionalSecondDigits = v1;
FuzzerInjectionPoint(6);
const t5 = constructor(129, Int16Array).Intl.DateTimeFormat;
FuzzerInjectionPoint(7);
const v13 = t5(constructor, Uint8Array);
FuzzerInjectionPoint(8);
v13[Symbol.toPrimitive] = f3;
FuzzerInjectionPoint(9);
const v15 = v13.formatRange(v13, 5);
FuzzerInjectionPoint(10);
v15.codePointAt(v15);
FuzzerInjectionPoint(11);