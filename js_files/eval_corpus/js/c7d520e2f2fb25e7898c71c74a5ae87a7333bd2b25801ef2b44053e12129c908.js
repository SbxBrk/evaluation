
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = Int16Array.length;
FuzzerInjectionPoint(3);
    function f7(a8, a9) {
FuzzerInjectionPoint(4);
        return 129;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    Uint8Array.fractionalSecondDigits = v5;
FuzzerInjectionPoint(7);
    const t6 = constructor(f0, 129, f0, Int16Array).Intl.DateTimeFormat;
FuzzerInjectionPoint(8);
    const v17 = t6(constructor, Uint8Array);
FuzzerInjectionPoint(9);
    v17[Symbol.toPrimitive] = f7;
FuzzerInjectionPoint(10);
    const v19 = v17.formatRange(v17, 5);
FuzzerInjectionPoint(11);
    v19.codePointAt(v19);
FuzzerInjectionPoint(12);
    return f0;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);