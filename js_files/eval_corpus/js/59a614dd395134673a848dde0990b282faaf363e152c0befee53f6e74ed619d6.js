
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v3 = [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(3);
    const v6 = new Proxy(v3, {});
FuzzerInjectionPoint(4);
    const v7 = v6.slice(4294967296);
FuzzerInjectionPoint(5);
    try { v7.map(a2); } catch (e) {}
FuzzerInjectionPoint(6);
    return f1;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
f1(4294967296);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(11);
f1(4294967296);
FuzzerInjectionPoint(12);