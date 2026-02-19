
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /(\xed\xb0\x80)\x01/dvsgiy;
FuzzerInjectionPoint(2);
const v11 = {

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
                return "";
FuzzerInjectionPoint(10);
            },

        };
FuzzerInjectionPoint(12);
        const v6 = {};
FuzzerInjectionPoint(13);
        function f7(a8) {
FuzzerInjectionPoint(14);
            return f7;
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        v6.constructor = f7;
FuzzerInjectionPoint(17);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(18);
        return v5;
FuzzerInjectionPoint(19);
    },

};
FuzzerInjectionPoint(21);
const v12 = { ...v11 };