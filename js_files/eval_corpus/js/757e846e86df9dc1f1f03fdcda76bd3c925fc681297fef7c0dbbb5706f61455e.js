
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v4 = Math.acosh();
FuzzerInjectionPoint(3);
    function f5(a6, a7, a8) {
FuzzerInjectionPoint(4);
        for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(5);
            let v10;
FuzzerInjectionPoint(6);
            try { v10 = ("function").repeat(v4); } catch (e) {}
FuzzerInjectionPoint(7);
            v10.slice(v10);
FuzzerInjectionPoint(8);
            function f12() {
FuzzerInjectionPoint(9);
                return v9;
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        return Math;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    f5(f5(Math, f0, v4), "function", f5);
FuzzerInjectionPoint(15);
    return a1;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v15 = f0();
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(20);
f0(v15);
FuzzerInjectionPoint(21);