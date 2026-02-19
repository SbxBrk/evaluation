
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v8 = {

    get g() {
FuzzerInjectionPoint(3);
        function f2(a3, a4) {
FuzzerInjectionPoint(4);
            return this;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        const v6 = f2().Realm;
FuzzerInjectionPoint(7);
        try { v6.navigate(1.7976931348623157e+308); } catch (e) {}
FuzzerInjectionPoint(8);
        return f2;
FuzzerInjectionPoint(9);
    },

};
FuzzerInjectionPoint(11);
const v9 = { ...v8 };