
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2, a3) {
FuzzerInjectionPoint(3);
        const v5 = {

            valueOf() {
FuzzerInjectionPoint(5);
            },

        };
FuzzerInjectionPoint(7);
        class C6 {

        }
FuzzerInjectionPoint(9);
        function f7(a8) {
FuzzerInjectionPoint(10);
            const t9 = constructor().Intl.NumberFormat;
FuzzerInjectionPoint(11);
            return t9(2040, a2, constructor).formatRange(14, 2040);
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        C6.toString = f7;
FuzzerInjectionPoint(14);
        const v17 = C6.toString;
FuzzerInjectionPoint(15);
        const v18 = [v17,v17];
FuzzerInjectionPoint(16);
        v18.toJSON = v17;
FuzzerInjectionPoint(17);
        JSON.toJSON = v18;
FuzzerInjectionPoint(18);
        JSON.parse(JSON.stringify(JSON));
FuzzerInjectionPoint(19);
    }

}
FuzzerInjectionPoint(21);
new C0(C0, C0);
FuzzerInjectionPoint(22);
new C0();