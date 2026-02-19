
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f2(a3, a4) {
FuzzerInjectionPoint(3);
        for (const v6 in arguments) {
FuzzerInjectionPoint(4);
        }
FuzzerInjectionPoint(5);
        let v8 = !a3;
FuzzerInjectionPoint(6);
        v8--;
FuzzerInjectionPoint(7);
        Math.imul(a1);
FuzzerInjectionPoint(8);
        return v8;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f2();
FuzzerInjectionPoint(11);
    return a1;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v12 = f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
f0(v12);
FuzzerInjectionPoint(17);