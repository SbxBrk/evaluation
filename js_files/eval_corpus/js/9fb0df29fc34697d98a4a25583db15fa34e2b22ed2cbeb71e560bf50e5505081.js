
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v3 = [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(3);
    const v4 = v3.pop();
FuzzerInjectionPoint(4);
    const v7 = new Proxy(v3, {});
FuzzerInjectionPoint(5);
    v7.pop();
FuzzerInjectionPoint(6);
    v7[1] = v7;
FuzzerInjectionPoint(7);
    const v9 = v7.slice(4294967296);
FuzzerInjectionPoint(8);
    v9.push(v4);
FuzzerInjectionPoint(9);
    return v9;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1(f1());
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(13);
f1(f1);
FuzzerInjectionPoint(14);