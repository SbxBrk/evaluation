
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /(\xed\xb0\x80)\x01/dvsgiy;
FuzzerInjectionPoint(2);
const v12 = {

    [""]: v0,

    get f() {
FuzzerInjectionPoint(5);
        const v5 = {

            get f() {
FuzzerInjectionPoint(7);
                for (const v4 of this) {
FuzzerInjectionPoint(8);
                }
FuzzerInjectionPoint(9);
                return v0;
FuzzerInjectionPoint(10);
            },

        };
FuzzerInjectionPoint(12);
        const v6 = {};
FuzzerInjectionPoint(13);
        function f7(a8) {
FuzzerInjectionPoint(14);
            return this;
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        v6.constructor = f7;
FuzzerInjectionPoint(17);
        try { v6.values(); } catch (e) {}
FuzzerInjectionPoint(18);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(19);
        return this;
FuzzerInjectionPoint(20);
    },

};
FuzzerInjectionPoint(22);
const v13 = { ...v12 };