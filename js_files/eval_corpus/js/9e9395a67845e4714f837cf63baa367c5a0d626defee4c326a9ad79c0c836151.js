
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f7() {
FuzzerInjectionPoint(4);
        const v8 = `
FuzzerInjectionPoint(5);
            /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(6);
        `;
FuzzerInjectionPoint(7);
        v8.padEnd(3599).charAt();
FuzzerInjectionPoint(8);
        return F0;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f7();
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
new F0(F0, F0, F0, F0);
FuzzerInjectionPoint(13);