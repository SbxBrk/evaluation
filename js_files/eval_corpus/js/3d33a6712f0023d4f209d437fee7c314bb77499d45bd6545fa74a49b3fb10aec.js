
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = { maxByteLength: 10000 };
FuzzerInjectionPoint(2);
const v4 = Array(4);
FuzzerInjectionPoint(3);
v4.push(v1);
FuzzerInjectionPoint(4);
function f6(a7, a8) {
FuzzerInjectionPoint(5);
    const v9 = `
FuzzerInjectionPoint(6);
        /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(7);
    `;
FuzzerInjectionPoint(8);
    const v11 = { h: v4, type: v9 };
FuzzerInjectionPoint(9);
    v11.b = v11;
FuzzerInjectionPoint(10);
    JSON.stringify(v11);
FuzzerInjectionPoint(11);
    return 10000;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
try { f6(); } catch (e) {}
FuzzerInjectionPoint(14);