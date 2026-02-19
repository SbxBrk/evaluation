
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    let v3 = 9007199254740992n;
FuzzerInjectionPoint(3);
    const v4 = v3--;
FuzzerInjectionPoint(4);
    function f5(a6) {
FuzzerInjectionPoint(5);
        return a2;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    try { f5.apply(v4, v4); } catch (e) {}
FuzzerInjectionPoint(8);
    return v3;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v8 = f0(f0, f0);
FuzzerInjectionPoint(11);
f0(v8, f0);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
f0(f0, v8);
FuzzerInjectionPoint(14);