
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f3() {
FuzzerInjectionPoint(3);
        return f3;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    class C4 {

        constructor(a6, a7, a8, a9) {
FuzzerInjectionPoint(7);
            function f10() {
FuzzerInjectionPoint(8);
                try {
FuzzerInjectionPoint(9);
                    for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(10);
                        !v11;
FuzzerInjectionPoint(11);
                        const v17 = {

                            [Set](a15, a16) {
FuzzerInjectionPoint(13);
                            },

                        };
FuzzerInjectionPoint(15);
                    }
FuzzerInjectionPoint(16);
                } catch(e18) {
FuzzerInjectionPoint(17);
                }
FuzzerInjectionPoint(18);
                return a2;
FuzzerInjectionPoint(19);
            }
FuzzerInjectionPoint(20);
            const v19 = this.constructor;
FuzzerInjectionPoint(21);
            try { new v19(); } catch (e) {}
FuzzerInjectionPoint(22);
            this.constructor = f3;
FuzzerInjectionPoint(23);
            const v21 = this.constructor;
FuzzerInjectionPoint(24);
            let v22;
FuzzerInjectionPoint(25);
            try { v22 = new v21(v19, v19, a9, a9); } catch (e) {}
FuzzerInjectionPoint(26);
            v22.length;
FuzzerInjectionPoint(27);
        }

    }
FuzzerInjectionPoint(29);
    new C4();
FuzzerInjectionPoint(30);
    return a1;
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
f0();