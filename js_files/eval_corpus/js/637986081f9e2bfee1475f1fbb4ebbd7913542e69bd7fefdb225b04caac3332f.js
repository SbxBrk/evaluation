
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f3() {
FuzzerInjectionPoint(3);
        return a2;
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
                        const v16 = {

                            [Set](a14, a15) {
FuzzerInjectionPoint(12);
                            },

                        };
FuzzerInjectionPoint(14);
                    }
FuzzerInjectionPoint(15);
                } catch(e17) {
FuzzerInjectionPoint(16);
                }
FuzzerInjectionPoint(17);
                return f10;
FuzzerInjectionPoint(18);
            }
FuzzerInjectionPoint(19);
            const v18 = this.constructor;
FuzzerInjectionPoint(20);
            try { new v18(); } catch (e) {}
FuzzerInjectionPoint(21);
            this.constructor = f3;
FuzzerInjectionPoint(22);
            const v20 = this.constructor;
FuzzerInjectionPoint(23);
            let v21;
FuzzerInjectionPoint(24);
            try { v21 = new v20(v18, v18, a9, a9); } catch (e) {}
FuzzerInjectionPoint(25);
            v21.length;
FuzzerInjectionPoint(26);
        }

    }
FuzzerInjectionPoint(28);
    new C4();
FuzzerInjectionPoint(29);
    return a1;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
f0(f0, f0);