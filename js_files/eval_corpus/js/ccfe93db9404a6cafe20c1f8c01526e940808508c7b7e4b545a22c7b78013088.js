
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(4);
            ("HJm").startsWith("HJm");
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        return f0;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    try { f4(); } catch (e) {}
FuzzerInjectionPoint(9);
    f4();
FuzzerInjectionPoint(10);
    const v10 = f4();
FuzzerInjectionPoint(11);
    f4();
FuzzerInjectionPoint(12);
    return v10;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v12 = f0(f0, f0, f0);
FuzzerInjectionPoint(15);
const v13 = f0(v12, v12, v12);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(17);
f0(v13, v12, v12);
FuzzerInjectionPoint(18);