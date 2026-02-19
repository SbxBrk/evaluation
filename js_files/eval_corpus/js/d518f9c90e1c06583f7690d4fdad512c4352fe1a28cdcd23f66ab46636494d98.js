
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
                    const v9 = d8.serializer;
FuzzerInjectionPoint(12);
                    v9.serialize(v7);
FuzzerInjectionPoint(13);
                    return v9;
FuzzerInjectionPoint(14);
                },

            };
FuzzerInjectionPoint(16);
            return v11;
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
        f2(f2, f2(f2, v1));
FuzzerInjectionPoint(19);
        return f2;
FuzzerInjectionPoint(20);
    },

};
FuzzerInjectionPoint(22);
const v22 = {

    n(a16, a17, a18) {
FuzzerInjectionPoint(24);
        return Reflect.apply(v14.valueOf, 9, v14);
FuzzerInjectionPoint(25);
    },

};
FuzzerInjectionPoint(27);
try { v22.n(v22, v14, 9, v14, v14); } catch (e) {}