
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    const v4 = [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(3);
    v4[0];
FuzzerInjectionPoint(4);
    v4.pop();
FuzzerInjectionPoint(5);
    const v9 = new Proxy(v4, {});
FuzzerInjectionPoint(6);
    return v9.slice(4294967296).push(1997678962n);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f2();
FuzzerInjectionPoint(9);
f2(4294967296);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);