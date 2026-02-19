
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v5 = a3.split;
FuzzerInjectionPoint(4);
    function f6(a7) {
FuzzerInjectionPoint(5);
        const t4 = this.Intl.RelativeTimeFormat;
FuzzerInjectionPoint(6);
        const v11 = new t4();
FuzzerInjectionPoint(7);
        return v11;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    v5.constructor = f6;
FuzzerInjectionPoint(10);
    const t9 = v5.constructor;
FuzzerInjectionPoint(11);
    const v13 = t9();
FuzzerInjectionPoint(12);
    v13.arguments = v13;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
new F1("-5");
FuzzerInjectionPoint(15);