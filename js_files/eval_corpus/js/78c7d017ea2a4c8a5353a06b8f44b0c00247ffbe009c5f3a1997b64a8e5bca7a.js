
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        const v5 = [11,-46062,11,8402];
FuzzerInjectionPoint(4);
        for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(5);
            v5[v6];
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        return v5;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f4();
FuzzerInjectionPoint(10);
    "p" + -4294967295;
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v12 = f0(f0, f0, f0);
FuzzerInjectionPoint(14);
const v13 = f0(f0, f0, f0);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
f0(v13, v12, f0);
FuzzerInjectionPoint(17);