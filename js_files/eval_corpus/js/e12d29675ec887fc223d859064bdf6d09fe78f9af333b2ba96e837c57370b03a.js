
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v14 = {

    valueOf() {
FuzzerInjectionPoint(3);
        const v5 = JSON.stringify({ a: 512 });
FuzzerInjectionPoint(4);
        function f6(a7, a8) {
FuzzerInjectionPoint(5);
            const v11 = {

                ...a8,

                type: v5,

                get f() {
FuzzerInjectionPoint(9);
                    JSON.stringify(this);
FuzzerInjectionPoint(10);
                    return a8;
FuzzerInjectionPoint(11);
                },

            };
FuzzerInjectionPoint(13);
            return v11;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        const v12 = f6(9, this);
FuzzerInjectionPoint(16);
        f6(f6, v12);
FuzzerInjectionPoint(17);
        return v12;
FuzzerInjectionPoint(18);
    },

};
FuzzerInjectionPoint(20);
const v22 = {

    n(a16, a17, a18) {
FuzzerInjectionPoint(22);
        Reflect.apply(v14.valueOf, 9, v14);
FuzzerInjectionPoint(23);
        return 9;
FuzzerInjectionPoint(24);
    },

};
FuzzerInjectionPoint(26);
try { v22.n(); } catch (e) {}