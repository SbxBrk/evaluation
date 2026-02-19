
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
        f0(f0, a3, a3);
FuzzerInjectionPoint(4);
    } catch(e5) {
FuzzerInjectionPoint(5);
        const v8 = Array(4096);
FuzzerInjectionPoint(6);
        const v9 = `
FuzzerInjectionPoint(7);
            /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(8);
        `;
FuzzerInjectionPoint(9);
        JSON.stringify({ type: v9, b: v8 });
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return a2;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);