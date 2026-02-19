
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4, a5, a6) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v7 = `
FuzzerInjectionPoint(4);
        /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(5);
    `;
FuzzerInjectionPoint(6);
    const t5 = true.constructor;
FuzzerInjectionPoint(7);
    const v10 = new t5(F1);
FuzzerInjectionPoint(8);
    JSON.stringify({ type: v7, b: v10 });
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
new F1();
FuzzerInjectionPoint(11);