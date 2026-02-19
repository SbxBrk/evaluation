
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v15 = {

    valueOf() {
FuzzerInjectionPoint(3);
        function f3(a4, a5) {
FuzzerInjectionPoint(4);
            const v12 = {

                ...a5,

                get b() {
FuzzerInjectionPoint(7);
                    function f7(a8) {
FuzzerInjectionPoint(8);
                        return f7;
FuzzerInjectionPoint(9);
                    }
FuzzerInjectionPoint(10);
                    this[Symbol] = f7;
FuzzerInjectionPoint(11);
                    return Symbol;
FuzzerInjectionPoint(12);
                },

                get f() {
FuzzerInjectionPoint(14);
                    return JSON.stringify(this);
FuzzerInjectionPoint(15);
                },

            };
FuzzerInjectionPoint(17);
            return v12;
FuzzerInjectionPoint(18);
        }
FuzzerInjectionPoint(19);
        f3(f3, f3());
FuzzerInjectionPoint(20);
        return 9;
FuzzerInjectionPoint(21);
    },

};
FuzzerInjectionPoint(23);
const v23 = {

    n(a17, a18, a19) {
FuzzerInjectionPoint(25);
        const v21 = v15.valueOf;
FuzzerInjectionPoint(26);
        Reflect.apply(v21, 9, v15);
FuzzerInjectionPoint(27);
        return v21;
FuzzerInjectionPoint(28);
    },

};
FuzzerInjectionPoint(30);
try { v23.n(v23); } catch (e) {}