
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    const v4 = [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(3);
    const v5 = v4.pop();
FuzzerInjectionPoint(4);
    const v8 = new Proxy(v4, {});
FuzzerInjectionPoint(5);
    const v9 = v8.slice(4294967296);
FuzzerInjectionPoint(6);
    v9[0] = v5;
FuzzerInjectionPoint(7);
    v9.push(1997678962n);
FuzzerInjectionPoint(8);
    return f2;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f2(1997678962n);
FuzzerInjectionPoint(11);
f2(4294967296);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);