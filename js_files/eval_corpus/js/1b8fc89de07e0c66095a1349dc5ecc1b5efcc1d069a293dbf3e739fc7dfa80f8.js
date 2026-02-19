
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(3);
        const v5 = v4--;
FuzzerInjectionPoint(4);
        function F6(a8, a9) {
FuzzerInjectionPoint(5);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
            this.e = v5;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        new F6(f0, F6);
FuzzerInjectionPoint(9);
        v4++;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v12 = f0(f0, f0, f0);
FuzzerInjectionPoint(14);
f0(f0, v12, v12);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
f0(v12, v12, v12);
FuzzerInjectionPoint(17);