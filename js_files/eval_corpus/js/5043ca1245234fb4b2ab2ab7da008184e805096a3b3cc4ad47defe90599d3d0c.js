
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    function f5() {
FuzzerInjectionPoint(3);
        return 3540;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    class C6 {

        constructor(a8, a9, a10, a11) {
FuzzerInjectionPoint(7);
            const v12 = this.constructor;
FuzzerInjectionPoint(8);
            try { new v12(1000000000000.0); } catch (e) {}
FuzzerInjectionPoint(9);
            this.constructor = f5;
FuzzerInjectionPoint(10);
            const v14 = this.constructor;
FuzzerInjectionPoint(11);
            let v15;
FuzzerInjectionPoint(12);
            try { v15 = v14(); } catch (e) {}
FuzzerInjectionPoint(13);
            function f16(a17, a18, a19) {
FuzzerInjectionPoint(14);
                class C20 {

                    static {
FuzzerInjectionPoint(16);
                    }

                }
FuzzerInjectionPoint(18);
                return a18;
FuzzerInjectionPoint(19);
            }
FuzzerInjectionPoint(20);
            v15.length;
FuzzerInjectionPoint(21);
        }

    }
FuzzerInjectionPoint(23);
    new C6();
FuzzerInjectionPoint(24);
    return a4;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f2(1000000000000.0, f2);