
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
                    const t5 = e8.constructor;
FuzzerInjectionPoint(9);
                    const v10 = t5();
FuzzerInjectionPoint(10);
                    v10.name = v10;
FuzzerInjectionPoint(11);
                    function f11() {
FuzzerInjectionPoint(12);
                        function f12() {
FuzzerInjectionPoint(13);
                        }
FuzzerInjectionPoint(14);
                        return f12;
FuzzerInjectionPoint(15);
                    }
FuzzerInjectionPoint(16);
                    function f13(a14) {
FuzzerInjectionPoint(17);
                        return a1;
FuzzerInjectionPoint(18);
                    }
FuzzerInjectionPoint(19);
                    Object.defineProperty(v10, "toString", { configurable: true, get: f11, set: f13 });
FuzzerInjectionPoint(20);
                    this.b = v10;
FuzzerInjectionPoint(21);
                }
FuzzerInjectionPoint(22);
            }

        }
FuzzerInjectionPoint(24);
        const v15 = new C3();
FuzzerInjectionPoint(25);
        d8.serializer.serialize(v15);
FuzzerInjectionPoint(26);
        return d8;
FuzzerInjectionPoint(27);
    },

};
FuzzerInjectionPoint(29);
v19.p();