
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
            function f10() {
FuzzerInjectionPoint(8);
                try {
FuzzerInjectionPoint(9);
                    for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(10);
                        delete this.c;
FuzzerInjectionPoint(11);
                        const v18 = {

                            [Set](a16, a17) {
FuzzerInjectionPoint(13);
                            },

                        };
FuzzerInjectionPoint(15);
                    }
FuzzerInjectionPoint(16);
                } catch(e19) {
FuzzerInjectionPoint(17);
                }
FuzzerInjectionPoint(18);
                return a2;
FuzzerInjectionPoint(19);
            }
FuzzerInjectionPoint(20);
            const v20 = this.constructor;
FuzzerInjectionPoint(21);
            try { new v20(); } catch (e) {}
FuzzerInjectionPoint(22);
            this.constructor = f3;
FuzzerInjectionPoint(23);
            const v22 = this.constructor;
FuzzerInjectionPoint(24);
            let v23;
FuzzerInjectionPoint(25);
            try { v23 = new v22(v20, v20, a9, a9); } catch (e) {}
FuzzerInjectionPoint(26);
            v23.length;
FuzzerInjectionPoint(27);
        }

    }
FuzzerInjectionPoint(29);
    new C4(f3, f3, f0, a2);
FuzzerInjectionPoint(30);
    return C4;
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
f0(f0, f0);