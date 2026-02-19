
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor.caller;
FuzzerInjectionPoint(2);
const v4 = constructor();
FuzzerInjectionPoint(3);
const t2 = v4.Intl.DateTimeFormat;
FuzzerInjectionPoint(4);
const v8 = t2().formatRangeToParts(8, v3);
FuzzerInjectionPoint(5);
const v9 = `
FuzzerInjectionPoint(6);
    /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(7);
`;
FuzzerInjectionPoint(8);
JSON.parse(JSON.stringify({ type: v9, ["symbol"]: v8, b: v4 }));
FuzzerInjectionPoint(9);