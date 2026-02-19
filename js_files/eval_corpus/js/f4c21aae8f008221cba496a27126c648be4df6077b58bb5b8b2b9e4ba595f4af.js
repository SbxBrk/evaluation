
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
                        const v16 = {

                            [this](a14, a15) {
FuzzerInjectionPoint(13);
                            },

                        };
FuzzerInjectionPoint(15);
                    }
FuzzerInjectionPoint(16);
                } catch(e17) {
FuzzerInjectionPoint(17);
                    class C18 {

                        o(a20) {
FuzzerInjectionPoint(19);
                            let v21 = 0;
FuzzerInjectionPoint(20);
                            function F22(a24, a25, a26) {
FuzzerInjectionPoint(21);
                                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(22);
                            }
FuzzerInjectionPoint(23);
                            while ((() => {
FuzzerInjectionPoint(24);
                                    const v28 = v21 < 30271;
FuzzerInjectionPoint(25);
                                    !v28;
FuzzerInjectionPoint(26);
                                    return v28;
FuzzerInjectionPoint(27);
                                })()) {
FuzzerInjectionPoint(28);
                                v21++;
FuzzerInjectionPoint(29);
                            }
FuzzerInjectionPoint(30);
                        }

                    }
FuzzerInjectionPoint(32);
                }
FuzzerInjectionPoint(33);
                return f3;
FuzzerInjectionPoint(34);
            }
FuzzerInjectionPoint(35);
            const v31 = this.constructor;
FuzzerInjectionPoint(36);
            try { new v31(); } catch (e) {}
FuzzerInjectionPoint(37);
            this.constructor = f3;
FuzzerInjectionPoint(38);
            const v33 = this.constructor;
FuzzerInjectionPoint(39);
            let v34;
FuzzerInjectionPoint(40);
            try { v34 = new v33(); } catch (e) {}
FuzzerInjectionPoint(41);
            v34.length;
FuzzerInjectionPoint(42);
        }

    }
FuzzerInjectionPoint(44);
    new C4(C4, f3, f0, f0);
FuzzerInjectionPoint(45);
    return f3;
FuzzerInjectionPoint(46);
}
FuzzerInjectionPoint(47);
f0(f0, f0);