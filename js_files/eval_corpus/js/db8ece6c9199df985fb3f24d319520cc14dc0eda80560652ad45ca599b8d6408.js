
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = `
FuzzerInjectionPoint(3);
        function f5(a6, a7) {
FuzzerInjectionPoint(4);
            async function f8(a9, a10) {
FuzzerInjectionPoint(5);
                await using v11 = a10;
FuzzerInjectionPoint(6);
                return a2;
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
            /Qh[xyz]\p{Nd}/musgy;
FuzzerInjectionPoint(9);
            return f5;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
    `;
FuzzerInjectionPoint(12);
    eval(v4);
FuzzerInjectionPoint(13);
    return v4;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
try { f0(); } catch (e) {}
FuzzerInjectionPoint(16);