
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try {
FuzzerInjectionPoint(2);
    const v2 = Array(4096);
FuzzerInjectionPoint(3);
    v2.fill(v2);
FuzzerInjectionPoint(4);
    const v4 = `
FuzzerInjectionPoint(5);
        /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(6);
    `;
FuzzerInjectionPoint(7);
    JSON.stringify({ type: v4, b: v2 });
FuzzerInjectionPoint(8);
} catch(e9) {
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);