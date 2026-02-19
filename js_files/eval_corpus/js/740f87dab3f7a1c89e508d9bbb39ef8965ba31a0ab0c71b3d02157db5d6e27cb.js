
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = Math.acosh(Math);
FuzzerInjectionPoint(3);
    function f6(a7, a8, a9) {
FuzzerInjectionPoint(4);
        for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(5);
            let v11;
FuzzerInjectionPoint(6);
            try { v11 = ("55855").repeat(v4); } catch (e) {}
FuzzerInjectionPoint(7);
            v11.matchAll(v10);
FuzzerInjectionPoint(8);
            v11.slice(v11).trimLeft();
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        return f0;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f6(f0, a1, f6);
FuzzerInjectionPoint(13);
    f6("55855", "55855", a2);
FuzzerInjectionPoint(14);
    %OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(15);
    f6();
FuzzerInjectionPoint(16);
    return f0;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v18 = f0.prototype;
FuzzerInjectionPoint(19);
v18.constructor(f0, f0, v18, v18);
FuzzerInjectionPoint(20);