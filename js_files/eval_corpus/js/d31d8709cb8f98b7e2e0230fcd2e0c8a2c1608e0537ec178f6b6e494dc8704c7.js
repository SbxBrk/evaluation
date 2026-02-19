
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = `
FuzzerInjectionPoint(3);
        function f6(a7, a8) {
FuzzerInjectionPoint(4);
            const v10 = new BigInt64Array(97);
FuzzerInjectionPoint(5);
            function f12(a13, a14, a15, a16) {
FuzzerInjectionPoint(6);
                ({}).constructor;
FuzzerInjectionPoint(7);
                return f12;
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
            const v19 = Symbol.name;
FuzzerInjectionPoint(10);
            let v20;
FuzzerInjectionPoint(11);
            try { v20 = Symbol(v19, v10); } catch (e) {}
FuzzerInjectionPoint(12);
            v20.description;
FuzzerInjectionPoint(13);
            return /Qh[xyz]\p{Nd}/musgy;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
    `;
FuzzerInjectionPoint(16);
    eval(v5);
FuzzerInjectionPoint(17);
    return 97;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
try { f1(f1, 97, f1); } catch (e) {}
FuzzerInjectionPoint(20);