
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    static {
FuzzerInjectionPoint(3);
        function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
            const v6 = `
FuzzerInjectionPoint(5);
                function f7(a8, a9) {
FuzzerInjectionPoint(6);
                    function f10() {
FuzzerInjectionPoint(7);
                        return a8;
FuzzerInjectionPoint(8);
                    }
FuzzerInjectionPoint(9);
                    class C11 extends f10 {
FuzzerInjectionPoint(10);
                        constructor(a13) {
FuzzerInjectionPoint(11);
                            const t10 = 1887;
FuzzerInjectionPoint(12);
                            t10.#h = 512;
FuzzerInjectionPoint(13);
                            eval = [5.0,-2.2250738585072014e-308];
FuzzerInjectionPoint(14);
                        }
FuzzerInjectionPoint(15);
                    }
FuzzerInjectionPoint(16);
                    return f2;
FuzzerInjectionPoint(17);
                }
FuzzerInjectionPoint(18);
            `;
FuzzerInjectionPoint(19);
            eval(v6);
FuzzerInjectionPoint(20);
        }
FuzzerInjectionPoint(21);
        try { f2.apply(f2, this, this, C0, C0); } catch (e) {}
FuzzerInjectionPoint(22);
    }

    #n(a22, a23) {
FuzzerInjectionPoint(24);
    }

}