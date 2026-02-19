
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    constructor(a4) {
FuzzerInjectionPoint(3);
        for (let v5 = 0; v5 < 32; v5++) {
FuzzerInjectionPoint(4);
            function f8(a9, a10) {
FuzzerInjectionPoint(5);
                const v19 = {

                    ...a10,

                    get c() {
FuzzerInjectionPoint(8);
                        function f12(a13, a14) {
FuzzerInjectionPoint(9);
                            a14(f8);
FuzzerInjectionPoint(10);
                        }
FuzzerInjectionPoint(11);
                        const v17 = new Promise(f12);
FuzzerInjectionPoint(12);
                        v17.then(-2.220446049250313e-16, f8);
FuzzerInjectionPoint(13);
                        return Promise;
FuzzerInjectionPoint(14);
                    },

                };
FuzzerInjectionPoint(16);
                return v19;
FuzzerInjectionPoint(17);
            }
FuzzerInjectionPoint(18);
            f8(760012.9145354438, f8(this, a4));
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
    }

}
FuzzerInjectionPoint(22);
new C2();