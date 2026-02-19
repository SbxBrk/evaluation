
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5, a6) {
FuzzerInjectionPoint(3);
        for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(4);
            this.f **= v8;
FuzzerInjectionPoint(5);
            v8++;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        return f0;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    try { f4(f0, f0); } catch (e) {}
FuzzerInjectionPoint(10);
    return f4;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0(f0, f0, f0);
FuzzerInjectionPoint(13);
const v12 = f0();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
f0(f0, v12, v12);
FuzzerInjectionPoint(16);