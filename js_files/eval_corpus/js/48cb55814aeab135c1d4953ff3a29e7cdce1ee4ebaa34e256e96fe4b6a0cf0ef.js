
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v6 = Math.abs(256);
FuzzerInjectionPoint(3);
    -v6;
FuzzerInjectionPoint(4);
    const v8 = Math.log10(v6);
FuzzerInjectionPoint(5);
    function f9(a10, a11, a12) {
FuzzerInjectionPoint(6);
        function f14(a15, a16, a17) {
FuzzerInjectionPoint(7);
            a16.toString();
FuzzerInjectionPoint(8);
            return a16(a15, v8);
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        f14(4, f14);
FuzzerInjectionPoint(11);
        return f1;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    let v21;
FuzzerInjectionPoint(14);
    try { v21 = f9(Math, f1, Math); } catch (e) {}
FuzzerInjectionPoint(15);
    return v21;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(20);
f1(f1, f1, 256);
FuzzerInjectionPoint(21);