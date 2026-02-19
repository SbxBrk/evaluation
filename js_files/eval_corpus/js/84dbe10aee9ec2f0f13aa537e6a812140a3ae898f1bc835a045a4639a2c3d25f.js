
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    let v2 = 128;
FuzzerInjectionPoint(3);
    function f3(a4, a5, a6) {
FuzzerInjectionPoint(4);
        for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(5);
            v2 <<= v7;
FuzzerInjectionPoint(6);
            v7++;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        return a1;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    try { f3(a1, f3, a1); } catch (e) {}
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0(f0);
FuzzerInjectionPoint(14);
const v11 = f0(f0);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
f0(v11);
FuzzerInjectionPoint(17);