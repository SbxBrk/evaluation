
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Proxy(Int32Array, Reflect);
FuzzerInjectionPoint(2);
const v4 = v3.bind(Reflect, Proxy, v3, v3);
FuzzerInjectionPoint(3);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(4);
    let v9;
FuzzerInjectionPoint(5);
    try { v9 = v4(); } catch (e) {}
FuzzerInjectionPoint(6);
    return v9;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f5();
FuzzerInjectionPoint(9);
f5();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(11);
f5();
FuzzerInjectionPoint(12);