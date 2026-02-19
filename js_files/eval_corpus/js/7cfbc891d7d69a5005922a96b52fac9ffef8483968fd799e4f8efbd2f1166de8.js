
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f5() {
FuzzerInjectionPoint(3);
        for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(4);
        }
FuzzerInjectionPoint(5);
        Math.exp("call");
FuzzerInjectionPoint(6);
        const v9 = {};
FuzzerInjectionPoint(7);
        return "call";
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    let v10;
FuzzerInjectionPoint(10);
    try { v10 = f5(); } catch (e) {}
FuzzerInjectionPoint(11);
    v10 == v10;
FuzzerInjectionPoint(12);
    return a1;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);