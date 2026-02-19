
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(4);
FuzzerInjectionPoint(2);
function f3(a4, a5) {
FuzzerInjectionPoint(3);
    const v6 = `
FuzzerInjectionPoint(4);
        /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(5);
    `;
FuzzerInjectionPoint(6);
    const v8 = { h: v2, type: v6 };
FuzzerInjectionPoint(7);
    v8.b = v8;
FuzzerInjectionPoint(8);
    JSON.stringify(v8);
FuzzerInjectionPoint(9);
    return 4;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
try { f3(); } catch (e) {}
FuzzerInjectionPoint(12);