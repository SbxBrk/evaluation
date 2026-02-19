
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
        return a4;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v7 = f3();
FuzzerInjectionPoint(6);
    function f9(a10, a11, a12) {
FuzzerInjectionPoint(7);
        for (let v13 = 0; v13 < 5; v13++) {
FuzzerInjectionPoint(8);
            for (const v14 of "55855") {
FuzzerInjectionPoint(9);
                const v15 = { construct: v7 };
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
            const v16 = ("55855").repeat(a11);
FuzzerInjectionPoint(12);
            v16.slice(v16);
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        return a1;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    let v18;
FuzzerInjectionPoint(17);
    try { v18 = f9(); } catch (e) {}
FuzzerInjectionPoint(18);
    f9(f0, f9, v18);
FuzzerInjectionPoint(19);
    return "55855";
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f0(f0, f0());
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(23);
f0();
FuzzerInjectionPoint(24);