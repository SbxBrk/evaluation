
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
        f0();
FuzzerInjectionPoint(4);
    } catch(e2) {
FuzzerInjectionPoint(5);
        const v3 = [-2.2250738585072014e-308,162.07628619403658,1000.0,-2.220446049250313e-16,-1000000000.0,420.75086250492313,1.0];
FuzzerInjectionPoint(6);
        function F4(a6, a7, a8, a9) {
FuzzerInjectionPoint(7);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
            class C11 {

            }
FuzzerInjectionPoint(10);
            const v12 = new C11();
FuzzerInjectionPoint(11);
            v12.c = -15362;
FuzzerInjectionPoint(12);
            const v13 = [v3,v12];
FuzzerInjectionPoint(13);
            const v14 = `
FuzzerInjectionPoint(14);
                /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(15);
            `;
FuzzerInjectionPoint(16);
            JSON.parse(JSON.stringify({ d: v13, type: v14 }));
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
        new F4(e2, e2, F4, v3);
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    return f0;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f0();