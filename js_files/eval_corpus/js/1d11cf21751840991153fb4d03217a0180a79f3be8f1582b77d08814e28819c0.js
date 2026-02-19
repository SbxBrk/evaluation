
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    const v23 = {

        ...a4,

        get f() {
FuzzerInjectionPoint(5);
            const v7 = {};
FuzzerInjectionPoint(6);
            const v12 = {

                o(a9, a10) {
FuzzerInjectionPoint(8);
                    function f11() {
FuzzerInjectionPoint(9);
                        return f11;
FuzzerInjectionPoint(10);
                    }
FuzzerInjectionPoint(11);
                    return a4;
FuzzerInjectionPoint(12);
                },

            };
FuzzerInjectionPoint(14);
            const v13 = this.__lookupSetter__;
FuzzerInjectionPoint(15);
            try { new v13(); } catch (e) {}
FuzzerInjectionPoint(16);
            const v17 = new BigInt64Array();
FuzzerInjectionPoint(17);
            v17[100];
FuzzerInjectionPoint(18);
            try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(19);
            return a4;
FuzzerInjectionPoint(20);
        },

        [512n](a21, a22) {
FuzzerInjectionPoint(22);
        },

    };
FuzzerInjectionPoint(24);
    return v23;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f2(-15n, f2());