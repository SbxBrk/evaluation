
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v3 = [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(3);
    const v4 = {};
FuzzerInjectionPoint(4);
    const v6 = new Proxy(v3, v4);
FuzzerInjectionPoint(5);
    const v7 = v6.slice(a2, v4, v4, Int8Array, f1);
FuzzerInjectionPoint(6);
    v7[0] = Int8Array;
FuzzerInjectionPoint(7);
    try { v7.filter(); } catch (e) {}
FuzzerInjectionPoint(8);
    return v4;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v9 = f1(Int8Array);
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(13);
f1(v9);
FuzzerInjectionPoint(14);