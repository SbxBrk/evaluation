
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = `
FuzzerInjectionPoint(3);
        /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(4);
    `;
FuzzerInjectionPoint(5);
    JSON.parse(JSON.stringify({ type: v4 }));
FuzzerInjectionPoint(6);
    return f0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);