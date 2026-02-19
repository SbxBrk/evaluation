
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 255;
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    function f5() {
FuzzerInjectionPoint(4);
        return a3;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    class C6 {

        constructor(a8, a9, a10, a11) {
FuzzerInjectionPoint(8);
            const v12 = this.constructor;
FuzzerInjectionPoint(9);
            try { new v12(); } catch (e) {}
FuzzerInjectionPoint(10);
            this.constructor = f5;
FuzzerInjectionPoint(11);
            const v14 = this.constructor;
FuzzerInjectionPoint(12);
            let v15;
FuzzerInjectionPoint(13);
            try { v15 = v14(); } catch (e) {}
FuzzerInjectionPoint(14);
            function f16(a17, a18, a19) {
FuzzerInjectionPoint(15);
                class C20 {

                    static #m(a22) {
FuzzerInjectionPoint(17);
                        const v27 = {

                            ["kS2QU"](a24, a25) {
FuzzerInjectionPoint(19);
                                v1 = 0;
FuzzerInjectionPoint(20);
                            },

                        };
FuzzerInjectionPoint(22);
                    }

                }
FuzzerInjectionPoint(24);
                return v1;
FuzzerInjectionPoint(25);
            }
FuzzerInjectionPoint(26);
            v15.length;
FuzzerInjectionPoint(27);
        }

    }
FuzzerInjectionPoint(29);
    new C6();
FuzzerInjectionPoint(30);
    return a4;
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
f2(f2);