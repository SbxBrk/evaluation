
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v12 = {

    valueOf() {
FuzzerInjectionPoint(3);
        function f4(a5, a6) {
FuzzerInjectionPoint(4);
            const v9 = {

                ...a6,

                type: a6,

                get f() {
FuzzerInjectionPoint(8);
                    return JSON.stringify(this);
FuzzerInjectionPoint(9);
                },

            };
FuzzerInjectionPoint(11);
            return v9;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        f4(f4, f4(9, this));
FuzzerInjectionPoint(14);
        return -1011010070n;
FuzzerInjectionPoint(15);
    },

};
FuzzerInjectionPoint(17);
const v19 = {

    n(a14, a15, a16) {
FuzzerInjectionPoint(19);
        v12.valueOf.call(-1011010070n);
FuzzerInjectionPoint(20);
        return this;
FuzzerInjectionPoint(21);
    },

};
FuzzerInjectionPoint(23);
try { v19.n(9, 9, v19, v19, -1011010070n); } catch (e) {}