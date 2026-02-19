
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
    }
FuzzerInjectionPoint(7);
    let v8;
FuzzerInjectionPoint(8);
    try { v8 = f4(); } catch (e) {}
FuzzerInjectionPoint(9);
    f4();
FuzzerInjectionPoint(10);
    f4();
FuzzerInjectionPoint(11);
    return v8;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v11 = f0();
FuzzerInjectionPoint(14);
f0(v11, v11, f0);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);