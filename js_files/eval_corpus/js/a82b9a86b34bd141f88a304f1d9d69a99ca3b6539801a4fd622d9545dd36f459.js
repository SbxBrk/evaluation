
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f3() {
FuzzerInjectionPoint(3);
        return a1;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    class C4 {

        constructor(a6, a7, a8, a9) {
FuzzerInjectionPoint(7);
            const v10 = this.constructor;
FuzzerInjectionPoint(8);
            try { new v10(); } catch (e) {}
FuzzerInjectionPoint(9);
            this.constructor = f3;
FuzzerInjectionPoint(10);
            function f12(a13, a14, a15) {
FuzzerInjectionPoint(11);
                for ((() => {
FuzzerInjectionPoint(12);
                        function f16() {
FuzzerInjectionPoint(13);
                            return a13;
FuzzerInjectionPoint(14);
                        }
FuzzerInjectionPoint(15);
                    })();

                    a13;

                    ) {
FuzzerInjectionPoint(18);
                }
FuzzerInjectionPoint(19);
                return f3;
FuzzerInjectionPoint(20);
            }
FuzzerInjectionPoint(21);
            const v17 = this.constructor;
FuzzerInjectionPoint(22);
            let v18;
FuzzerInjectionPoint(23);
            try { v18 = new v17(v10); } catch (e) {}
FuzzerInjectionPoint(24);
            v18.f;
FuzzerInjectionPoint(25);
        }

    }
FuzzerInjectionPoint(27);
    const v20 = new C4(f0, a2, C4, f0);
FuzzerInjectionPoint(28);
    return v20;
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
f0(f0, f0);