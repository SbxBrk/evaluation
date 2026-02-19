
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    class C2 {

    }
FuzzerInjectionPoint(4);
    function f3(a4) {
FuzzerInjectionPoint(5);
        return a4;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    Object.defineProperty(C2, "c", { configurable: true, set: f3 });
FuzzerInjectionPoint(8);
    function f5(a6, a7, a8) {
FuzzerInjectionPoint(9);
        for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(10);
            const v11 = ("55855").repeat();
FuzzerInjectionPoint(11);
            v11.slice(v11);
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        return C2;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    let v13;
FuzzerInjectionPoint(16);
    try { v13 = f5(); } catch (e) {}
FuzzerInjectionPoint(17);
    v13.c = v13;
FuzzerInjectionPoint(18);
    return f0;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v14 = f0();
FuzzerInjectionPoint(21);
f0();
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(23);
f0(v14);