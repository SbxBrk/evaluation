
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = `
FuzzerInjectionPoint(3);
        function f5() {
FuzzerInjectionPoint(4);
            return v4;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        class C6 extends f5 {
FuzzerInjectionPoint(7);
            constructor(a8) {
FuzzerInjectionPoint(8);
                const t7 = 1887;
FuzzerInjectionPoint(9);
                t7.#h = 512;
FuzzerInjectionPoint(10);
                eval = [5.0,-2.2250738585072014e-308];
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
    `;
FuzzerInjectionPoint(14);
    eval(v4);
FuzzerInjectionPoint(15);
    return v4;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
try { f0.apply(); } catch (e) {}
FuzzerInjectionPoint(18);