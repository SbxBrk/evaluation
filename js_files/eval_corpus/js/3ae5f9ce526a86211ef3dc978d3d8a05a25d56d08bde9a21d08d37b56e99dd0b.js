
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    class C4 {

        constructor(a6, a7) {
FuzzerInjectionPoint(4);
            function f8() {
FuzzerInjectionPoint(5);
                for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(6);
                    class C10 {

                    }
FuzzerInjectionPoint(8);
                    const v11 = new C10();
FuzzerInjectionPoint(9);
                    function F12() {
FuzzerInjectionPoint(10);
                        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
                    }
FuzzerInjectionPoint(12);
                    class C14 extends F12 {

                        [C10] = v11;

                    }
FuzzerInjectionPoint(15);
                    const v15 = new C14();
FuzzerInjectionPoint(16);
                    JSON.toJSON = v15;
FuzzerInjectionPoint(17);
                    JSON.parse(JSON.stringify(JSON));
FuzzerInjectionPoint(18);
                }
FuzzerInjectionPoint(19);
                return f8;
FuzzerInjectionPoint(20);
            }
FuzzerInjectionPoint(21);
            f8();
FuzzerInjectionPoint(22);
        }

    }
FuzzerInjectionPoint(24);
    new C4(f0, a3);
FuzzerInjectionPoint(25);
    return a1;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f0();