
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    let v4 = f0 << 4294967295;
FuzzerInjectionPoint(3);
    f = Math.floor(v4++);
FuzzerInjectionPoint(4);
    f++;
FuzzerInjectionPoint(5);
    return 4294967295;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v9 = f0();
FuzzerInjectionPoint(8);
f0(f0);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
f0(v9);
FuzzerInjectionPoint(11);