
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = `
FuzzerInjectionPoint(3);
        async function f5(a6, a7) {
FuzzerInjectionPoint(4);
            await using v8 = a7;
FuzzerInjectionPoint(5);
            return v8;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        /Qh[xyz]\p{Nd}/musgy;
FuzzerInjectionPoint(8);
    `;
FuzzerInjectionPoint(9);
    eval(v4);
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
try { f0(f0, f0, f0); } catch (e) {}
FuzzerInjectionPoint(13);