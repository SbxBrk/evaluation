
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v19 = {

    p(a1, a2) {
FuzzerInjectionPoint(3);
        class C3 {

            constructor(a5, a6) {
FuzzerInjectionPoint(5);
                try {
FuzzerInjectionPoint(6);
                    super.p();
FuzzerInjectionPoint(7);
                } catch(e8) {
FuzzerInjectionPoint(8);
                    const v9 = e8.constructor;
FuzzerInjectionPoint(9);
                    const v10 = v9(v9);
FuzzerInjectionPoint(10);
                    function f11() {
FuzzerInjectionPoint(11);
                        function f12() {
FuzzerInjectionPoint(12);
                            return a6;
FuzzerInjectionPoint(13);
                        }
FuzzerInjectionPoint(14);
                        return f12;
FuzzerInjectionPoint(15);
                    }
FuzzerInjectionPoint(16);
                    function f13(a14) {
FuzzerInjectionPoint(17);
                        return a14;
FuzzerInjectionPoint(18);
                    }
FuzzerInjectionPoint(19);
                    Object.defineProperty(v10, "toString", { configurable: true, get: f11, set: f13 });
FuzzerInjectionPoint(20);
                    v10.message = v10;
FuzzerInjectionPoint(21);
                    this.b = v10;
FuzzerInjectionPoint(22);
                }
FuzzerInjectionPoint(23);
            }

        }
FuzzerInjectionPoint(25);
        const v15 = new C3();
FuzzerInjectionPoint(26);
        d8.serializer.serialize(v15);
FuzzerInjectionPoint(27);
        return this;
FuzzerInjectionPoint(28);
    },

};
FuzzerInjectionPoint(30);
v19.p();