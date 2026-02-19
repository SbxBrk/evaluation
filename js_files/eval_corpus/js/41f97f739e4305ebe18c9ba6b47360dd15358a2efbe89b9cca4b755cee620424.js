
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(4);
            v5++;
FuzzerInjectionPoint(5);
            const v7 = v5 - v5;
FuzzerInjectionPoint(6);
            v5 != (v7 << v7);
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        return a1;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return f4();
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v11 = f0();
FuzzerInjectionPoint(13);
const v12 = f0(f0, v11, v11);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
f0(v11, v11, v12);
FuzzerInjectionPoint(16);