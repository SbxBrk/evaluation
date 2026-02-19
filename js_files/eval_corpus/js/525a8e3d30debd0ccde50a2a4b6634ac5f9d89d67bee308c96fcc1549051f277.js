
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    [1];

}
FuzzerInjectionPoint(4);
const v2 = new C1();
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

                type: a9,

                get f() {
FuzzerInjectionPoint(13);
                    return JSON.stringify(this);
FuzzerInjectionPoint(14);
                },

            };
FuzzerInjectionPoint(16);
            return v12;
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
        return f7(f7, f7(9, this));
FuzzerInjectionPoint(19);
    },

};
FuzzerInjectionPoint(21);
const v22 = {

    n(a17, a18, a19) {
FuzzerInjectionPoint(23);
        v15.valueOf.call(-1011010070n);
FuzzerInjectionPoint(24);
        return a17;
FuzzerInjectionPoint(25);
    },

};
FuzzerInjectionPoint(27);
try { v22.n(v22, v15, C1, v2, C1); } catch (e) {}