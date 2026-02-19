
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = `
FuzzerInjectionPoint(3);
        function f5(a6, a7) {
FuzzerInjectionPoint(4);
            function f8() {
FuzzerInjectionPoint(5);
                return f8;
FuzzerInjectionPoint(6);
            }
FuzzerInjectionPoint(7);
            class C9 extends f8 {
FuzzerInjectionPoint(8);
                constructor(a11) {
FuzzerInjectionPoint(9);
                    /(?:ab)?\p{Changes_When_NFKC_Casefolded}/mudgiy;
FuzzerInjectionPoint(10);
                }
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
            return v4;
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
    `;
FuzzerInjectionPoint(15);
    return eval(v4);
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
try { f0(f0, f0, f0); } catch (e) {}
FuzzerInjectionPoint(18);