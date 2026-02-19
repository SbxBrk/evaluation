
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor.caller;
FuzzerInjectionPoint(2);
const t0 = constructor().Intl.DateTimeFormat;
FuzzerInjectionPoint(3);
const v8 = t0().formatRangeToParts(8, v3);
FuzzerInjectionPoint(4);
const v9 = `
FuzzerInjectionPoint(5);
    new Int16Array(256);
FuzzerInjectionPoint(6);
    new Int16Array(919);
FuzzerInjectionPoint(7);
    new Int16Array(25);
FuzzerInjectionPoint(8);
    /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(9);
`;
FuzzerInjectionPoint(10);
JSON.stringify({ type: v9, ["symbol"]: v8 });
FuzzerInjectionPoint(11);