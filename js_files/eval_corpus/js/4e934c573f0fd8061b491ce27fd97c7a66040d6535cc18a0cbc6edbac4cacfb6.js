
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try {
FuzzerInjectionPoint(2);
    const v2 = Array(4096);
FuzzerInjectionPoint(3);
    v2[1299] = v2;
FuzzerInjectionPoint(4);
    v2.fill(v2);
FuzzerInjectionPoint(5);
    const v4 = `
FuzzerInjectionPoint(6);
        /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(7);
    `;
FuzzerInjectionPoint(8);
    JSON.stringify({ type: v4, b: v2 });
FuzzerInjectionPoint(9);
} catch(e9) {
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);