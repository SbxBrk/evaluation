
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
        new F0();
FuzzerInjectionPoint(5);
    } catch(e7) {
FuzzerInjectionPoint(6);
        const v8 = `
FuzzerInjectionPoint(7);
            const v9 = /U\ud808\udf45*Nq/mugiy;
FuzzerInjectionPoint(8);
            function F10(a12, a13) {
FuzzerInjectionPoint(9);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
                try { v9(); } catch (e) {}
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
            new F10();
FuzzerInjectionPoint(13);
        `;
FuzzerInjectionPoint(14);
        eval(v8);
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
new F0(F0, F0, F0, F0);
FuzzerInjectionPoint(18);