
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v2 = `
FuzzerInjectionPoint(4);
        /[\xe2\x81\xa3]abc|def|ghi/dvi;
FuzzerInjectionPoint(5);
    `;
FuzzerInjectionPoint(6);
    const v4 = v2.trimLeft(v2, this, v2, F0);
FuzzerInjectionPoint(7);
    v4.toLowerCase(F0, v4, F0);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F0();
FuzzerInjectionPoint(10);