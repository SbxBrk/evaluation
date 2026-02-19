
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v14 = {

    valueOf() {
FuzzerInjectionPoint(3);
        let v1 = this;
FuzzerInjectionPoint(4);
        function f2(a3, a4) {
FuzzerInjectionPoint(5);
            const v11 = {

                ...a4,

                get f() {
FuzzerInjectionPoint(8);
                    const v6 = [v1,this];
FuzzerInjectionPoint(9);
                    v1 = v6;
FuzzerInjectionPoint(10);
                    const v7 = { iterator: v6 };
FuzzerInjectionPoint(11);
                    d8.serializer.serialize(v7);
FuzzerInjectionPoint(12);
                    return "Ki";
FuzzerInjectionPoint(13);
                },

            };
FuzzerInjectionPoint(15);
            return v11;
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
        f2(f2, f2(v1, "Ki"));
FuzzerInjectionPoint(18);
        return "Ki";
FuzzerInjectionPoint(19);
    },

};
FuzzerInjectionPoint(21);
const v22 = {

    n(a16, a17, a18) {
FuzzerInjectionPoint(23);
        return Reflect.apply(v14.valueOf, "Ki", v14);
FuzzerInjectionPoint(24);
    },

};
FuzzerInjectionPoint(26);
try { v22.n(); } catch (e) {}