
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f5(a6) {
FuzzerInjectionPoint(4);
        const v7 = `
FuzzerInjectionPoint(5);
            \`4294967295${"Vr"}1073741824\`;
FuzzerInjectionPoint(6);
            /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(7);
        `;
FuzzerInjectionPoint(8);
        return a6;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f5();
FuzzerInjectionPoint(11);
    const v11 = this.constructor;
FuzzerInjectionPoint(12);
    try { new v11(); } catch (e) {}
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
new F0();
FuzzerInjectionPoint(15);