
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    [1];

}
FuzzerInjectionPoint(4);
new C1();
FuzzerInjectionPoint(5);
const v15 = {

    valueOf() {
FuzzerInjectionPoint(7);
        this.__proto__ = C1;
FuzzerInjectionPoint(8);
        function f7(a8, a9) {
FuzzerInjectionPoint(9);
            const v12 = {

                ...a9,

                get f() {
FuzzerInjectionPoint(12);
                    JSON.stringify(a9);
FuzzerInjectionPoint(13);
                    return 9;
FuzzerInjectionPoint(14);
                },

            };
FuzzerInjectionPoint(16);
            return v12;
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
        f7(f7, f7(9, this));
FuzzerInjectionPoint(19);
        return 9;
FuzzerInjectionPoint(20);
    },

};
FuzzerInjectionPoint(22);
const v22 = {

    n(a17, a18, a19) {
FuzzerInjectionPoint(24);
        v15.valueOf.call(-1011010070n);
FuzzerInjectionPoint(25);
        return a18;
FuzzerInjectionPoint(26);
    },

};
FuzzerInjectionPoint(28);
try { v22.n(); } catch (e) {}