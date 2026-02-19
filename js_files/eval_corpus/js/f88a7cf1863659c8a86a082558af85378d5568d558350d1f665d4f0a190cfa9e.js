
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2.2250738585072014e-308,162.07628619403658,1000.0,-2.220446049250313e-16,-1000000000.0,420.75086250492313,1.0];
FuzzerInjectionPoint(2);
function F1(a3, a4, a5, a6) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    class C8 {

    }
FuzzerInjectionPoint(6);
    const v9 = new C8();
FuzzerInjectionPoint(7);
    v9.c = -15362;
FuzzerInjectionPoint(8);
    const v10 = [v0,v9];
FuzzerInjectionPoint(9);
    const v11 = `
FuzzerInjectionPoint(10);
        /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(11);
    `;
FuzzerInjectionPoint(12);
    JSON.parse(JSON.stringify({ d: v10, type: v11 }));
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
new F1(F1, F1, v0, F1);