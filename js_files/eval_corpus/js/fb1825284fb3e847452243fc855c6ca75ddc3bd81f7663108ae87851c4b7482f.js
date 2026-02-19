
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor.caller;
FuzzerInjectionPoint(2);
const v5 = constructor().Intl;
FuzzerInjectionPoint(3);
const v6 = v5.DateTimeFormat;
FuzzerInjectionPoint(4);
const v8 = v6(v5, v6).formatRangeToParts(8, v3);
FuzzerInjectionPoint(5);
const v9 = `
FuzzerInjectionPoint(6);
    new Int16Array(256);
FuzzerInjectionPoint(7);
    const v14 = new Int16Array(919);
FuzzerInjectionPoint(8);
    new Int16Array(25, v14);
FuzzerInjectionPoint(9);
    /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(10);
`;
FuzzerInjectionPoint(11);
JSON.stringify({ type: v9, ["symbol"]: v8 });
FuzzerInjectionPoint(12);