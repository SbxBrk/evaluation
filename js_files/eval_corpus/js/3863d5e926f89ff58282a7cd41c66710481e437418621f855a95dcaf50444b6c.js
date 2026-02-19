
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    a3 ?? a3;
FuzzerInjectionPoint(3);
    const v5 = [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(4);
    v5[0];
FuzzerInjectionPoint(5);
    const v7 = v5.pop();
FuzzerInjectionPoint(6);
    v7 - v7;
FuzzerInjectionPoint(7);
    const v9 = {};
FuzzerInjectionPoint(8);
    v9.h = v9;
FuzzerInjectionPoint(9);
    const v11 = new Proxy(v5, v9);
FuzzerInjectionPoint(10);
    v11[1] = v11;
FuzzerInjectionPoint(11);
    return v11.slice(4294967296).push(1997678962n);
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f2(4294967296);
FuzzerInjectionPoint(14);
f2(4294967296);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(16);
f2();
FuzzerInjectionPoint(17);