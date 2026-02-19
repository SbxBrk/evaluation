
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor.caller;
FuzzerInjectionPoint(2);
const t1 = constructor(v3, v3).Intl.DateTimeFormat;
FuzzerInjectionPoint(3);
const v8 = t1().formatRangeToParts(8, v3);
FuzzerInjectionPoint(4);
const v9 = `
FuzzerInjectionPoint(5);
    /a(?:b)xa\ud808\udf45*/ms;
FuzzerInjectionPoint(6);
`;
FuzzerInjectionPoint(7);
JSON.stringify({ type: v9, ["symbol"]: v8 });
FuzzerInjectionPoint(8);