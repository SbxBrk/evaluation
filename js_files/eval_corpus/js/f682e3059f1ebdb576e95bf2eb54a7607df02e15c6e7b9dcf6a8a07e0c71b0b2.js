
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v8 = Math.atan2(2387, 2387);
FuzzerInjectionPoint(4);
    const v10 = constructor(constructor, this);
FuzzerInjectionPoint(5);
    v10.roundingIncrement = 10;
FuzzerInjectionPoint(6);
    v10.maximumFractionDigits = v8;
FuzzerInjectionPoint(7);
    const v12 = v10.Intl.NumberFormat;
FuzzerInjectionPoint(8);
    v12(v12, v10).format(4);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
new F1();
FuzzerInjectionPoint(11);