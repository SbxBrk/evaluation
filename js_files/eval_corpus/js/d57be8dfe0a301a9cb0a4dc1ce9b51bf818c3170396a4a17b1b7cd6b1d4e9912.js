
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1,57470,9007199254740992,48606,2147483647,64075,62787,-1737299980];
FuzzerInjectionPoint(2);
const v4 = constructor.caller;
FuzzerInjectionPoint(3);
const v6 = constructor().Intl;
FuzzerInjectionPoint(4);
const t3 = v6.DateTimeFormat;
FuzzerInjectionPoint(5);
const v9 = t3(v6, constructor, v6).formatRangeToParts(8, v4);
FuzzerInjectionPoint(6);
v9.fill(v0);
FuzzerInjectionPoint(7);
const v11 = `
FuzzerInjectionPoint(8);
    /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(9);
`;
FuzzerInjectionPoint(10);
JSON.stringify({ type: v11, ["symbol"]: v9 });
FuzzerInjectionPoint(11);