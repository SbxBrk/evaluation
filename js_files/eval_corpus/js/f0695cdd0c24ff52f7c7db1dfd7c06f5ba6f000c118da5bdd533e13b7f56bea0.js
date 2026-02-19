
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f6(a7) {
FuzzerInjectionPoint(4);
        let v8 = `
FuzzerInjectionPoint(5);
            [v8,a7,,...a4] = 109;
FuzzerInjectionPoint(6);
            764867.8174070313 * 764867.8174070313;
FuzzerInjectionPoint(7);
            \`4294967295${"Vr"}1073741824\`;
FuzzerInjectionPoint(8);
        `;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f6();
FuzzerInjectionPoint(11);
    const v13 = this.constructor;
FuzzerInjectionPoint(12);
    try { new v13(); } catch (e) {}
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
new F1();
FuzzerInjectionPoint(15);