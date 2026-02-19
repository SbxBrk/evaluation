
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    function f5() {
FuzzerInjectionPoint(3);
        return "I3l0J";
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    class C6 {

        constructor(a8, a9, a10, a11) {
FuzzerInjectionPoint(7);
            const v12 = this.constructor;
FuzzerInjectionPoint(8);
            try { new v12(); } catch (e) {}
FuzzerInjectionPoint(9);
            this.constructor = f5;
FuzzerInjectionPoint(10);
            const v14 = this.constructor;
FuzzerInjectionPoint(11);
            let v15;
FuzzerInjectionPoint(12);
            try { v15 = v14(f5, v14, f2, f5); } catch (e) {}
FuzzerInjectionPoint(13);
            const v24 = {

                ["kS2QU"](a17, a18) {
FuzzerInjectionPoint(15);
                    function F19() {
FuzzerInjectionPoint(16);
                        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(17);
                    }
FuzzerInjectionPoint(18);
                    for (let v21 = 0; v21 < 5; v21++) {
FuzzerInjectionPoint(19);
                        for (let v22 = 0; v22 < 5; v22++) {
FuzzerInjectionPoint(20);
                            F19["p"] = v22;
FuzzerInjectionPoint(21);
                        }
FuzzerInjectionPoint(22);
                    }
FuzzerInjectionPoint(23);
                },

            };
FuzzerInjectionPoint(25);
            v15.length;
FuzzerInjectionPoint(26);
        }

    }
FuzzerInjectionPoint(28);
    new C6(f2, a3, C6, "I3l0J");
FuzzerInjectionPoint(29);
    return C6;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
f2(f2, "kS2QU");