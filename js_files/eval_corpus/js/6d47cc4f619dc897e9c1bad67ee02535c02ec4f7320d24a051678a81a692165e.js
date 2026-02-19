
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    class C3 {

        static {
FuzzerInjectionPoint(4);
            const v7 = constructor.caller;
FuzzerInjectionPoint(5);
            const t4 = constructor(a2, constructor, this, v7).Intl.DateTimeFormat;
FuzzerInjectionPoint(6);
            const v12 = t4().formatRangeToParts(8, v7);
FuzzerInjectionPoint(7);
            const v13 = `
FuzzerInjectionPoint(8);
                /a(?:b)xa\ud808\udf45*/ms;
FuzzerInjectionPoint(9);
            `;
FuzzerInjectionPoint(10);
            JSON.stringify({ type: v13, ["-5"]: v12 });
FuzzerInjectionPoint(11);
        }

    }
FuzzerInjectionPoint(13);
    return "-5";
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f1(f1);