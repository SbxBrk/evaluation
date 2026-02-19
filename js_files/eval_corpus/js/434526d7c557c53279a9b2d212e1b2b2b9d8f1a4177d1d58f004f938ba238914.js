
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    let v3 = ([9007199254740990,-9007199254740990,256]).pop();
FuzzerInjectionPoint(3);
    v3--;
FuzzerInjectionPoint(4);
    const v5 = {};
FuzzerInjectionPoint(5);
    try { Proxy.apply(v5, v3); } catch (e) {}
FuzzerInjectionPoint(6);
    return Proxy;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);
const v9 = f0();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
f0(v9);
FuzzerInjectionPoint(12);