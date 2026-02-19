
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v6 = `
FuzzerInjectionPoint(4);
        /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(5);
    `;
FuzzerInjectionPoint(6);
    const t5 = v6.constructor;
FuzzerInjectionPoint(7);
    const v9 = new t5(F0);
FuzzerInjectionPoint(8);
    JSON.stringify({ type: v6, b: v9 });
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
new F0();
FuzzerInjectionPoint(11);