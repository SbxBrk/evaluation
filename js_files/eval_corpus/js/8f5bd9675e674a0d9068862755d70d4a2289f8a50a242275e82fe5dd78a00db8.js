
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v29 = {

    valueOf() {
FuzzerInjectionPoint(3);
        function f3(a4, a5) {
FuzzerInjectionPoint(4);
            const v26 = {

                ...a5,

                get f() {
FuzzerInjectionPoint(7);
                    const v7 = [this];
FuzzerInjectionPoint(8);
                    const v8 = [v7,v7];
FuzzerInjectionPoint(9);
                    const v9 = [v8,v8,v7];
FuzzerInjectionPoint(10);
                    const v10 = [v7,v9,v7,v8,v9];
FuzzerInjectionPoint(11);
                    function F13(a15, a16, a17, a18) {
FuzzerInjectionPoint(12);
                        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(13);
                        a15.f = a17;
FuzzerInjectionPoint(14);
                    }
FuzzerInjectionPoint(15);
                    new F13(v8, -4.876785008118752, -4.876785008118752);
FuzzerInjectionPoint(16);
                    new F13(v7, F13, 2.0);
FuzzerInjectionPoint(17);
                    const v21 = { iterator: v10 };
FuzzerInjectionPoint(18);
                    d8.serializer.serialize(v21);
FuzzerInjectionPoint(19);
                    JSON.stringify(this);
FuzzerInjectionPoint(20);
                    return f3;
FuzzerInjectionPoint(21);
                },

            };
FuzzerInjectionPoint(23);
            return v26;
FuzzerInjectionPoint(24);
        }
FuzzerInjectionPoint(25);
        f3(f3, f3(this, 9));
FuzzerInjectionPoint(26);
        return JSON;
FuzzerInjectionPoint(27);
    },

};
FuzzerInjectionPoint(29);
const v37 = {

    n(a31, a32, a33) {
FuzzerInjectionPoint(31);
        Reflect.apply(v29.valueOf, 9, v29);
FuzzerInjectionPoint(32);
        return this;
FuzzerInjectionPoint(33);
    },

};
FuzzerInjectionPoint(35);
try { v37.n(); } catch (e) {}