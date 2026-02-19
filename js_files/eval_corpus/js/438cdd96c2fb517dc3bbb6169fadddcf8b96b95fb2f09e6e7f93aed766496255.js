
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v6 = new Int32Array(3069);
FuzzerInjectionPoint(3);
    function f7() {
FuzzerInjectionPoint(4);
        for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(5);
            v6[v8];
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        return a1;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    try { f7(); } catch (e) {}
FuzzerInjectionPoint(10);
    f7();
FuzzerInjectionPoint(11);
    f7();
FuzzerInjectionPoint(12);
    f7();
FuzzerInjectionPoint(13);
    return f0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0(f0, f0, f0);
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);