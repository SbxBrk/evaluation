
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    const v4 = constructor.caller;
FuzzerInjectionPoint(3);
    const t1 = constructor().Intl.DateTimeFormat;
FuzzerInjectionPoint(4);
    const v9 = t1("symbol").formatRangeToParts(8, v4);
FuzzerInjectionPoint(5);
    const v10 = \`
FuzzerInjectionPoint(6);
        new Int16Array(256);
FuzzerInjectionPoint(7);
        const v15 = new Int16Array(919);
FuzzerInjectionPoint(8);
        new Int16Array(25, v15);
FuzzerInjectionPoint(9);
        /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(10);
    \`;
FuzzerInjectionPoint(11);
    JSON.stringify({ type: v10, ["symbol"]: v9 });
FuzzerInjectionPoint(12);
`;
FuzzerInjectionPoint(13);
eval(v0);
FuzzerInjectionPoint(14);