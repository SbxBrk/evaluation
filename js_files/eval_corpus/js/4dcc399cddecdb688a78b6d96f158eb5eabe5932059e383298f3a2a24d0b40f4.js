
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    static {
FuzzerInjectionPoint(3);
        const v5 = constructor.caller;
FuzzerInjectionPoint(4);
        const t2 = constructor().Intl.DateTimeFormat;
FuzzerInjectionPoint(5);
        const v10 = t2().formatRangeToParts(8, v5);
FuzzerInjectionPoint(6);
        const v11 = `
FuzzerInjectionPoint(7);
            /a(?:b)xa\ud808\udf45*/ms;
FuzzerInjectionPoint(8);
        `;
FuzzerInjectionPoint(9);
        JSON.stringify({ type: v11, ["name"]: v10 });
FuzzerInjectionPoint(10);
    }

}