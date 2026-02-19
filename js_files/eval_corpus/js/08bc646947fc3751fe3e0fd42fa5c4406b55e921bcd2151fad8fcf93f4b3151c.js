
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    static {
FuzzerInjectionPoint(3);
        function F2() {
FuzzerInjectionPoint(4);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        function f4(a5) {
FuzzerInjectionPoint(7);
            class C7 {

            }
FuzzerInjectionPoint(9);
            const v10 = new FinalizationRegistry(Date);
FuzzerInjectionPoint(10);
            v10.register(C7, -256, Date);
FuzzerInjectionPoint(11);
            function f12(a13, a14) {
FuzzerInjectionPoint(12);
                v10.unregister();
FuzzerInjectionPoint(13);
            }
FuzzerInjectionPoint(14);
            const v18 = {

                valueOf(a17) {
FuzzerInjectionPoint(16);
                },

            };
FuzzerInjectionPoint(18);
            return v18;
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
        const v19 = f4();
FuzzerInjectionPoint(21);
        function F20(a22, a23, a24) {
FuzzerInjectionPoint(22);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(23);
        }
FuzzerInjectionPoint(24);
        new F20(F2, f4, v19);
FuzzerInjectionPoint(25);
        gc();
FuzzerInjectionPoint(26);
    }

}
FuzzerInjectionPoint(28);
null === Date;
FuzzerInjectionPoint(29);
new Uint16Array(1073741824);