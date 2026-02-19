
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = [2.220446049250313e-16,5.702781357572725,-113.46219944855272,0.45867122856465004,2.0,1000000000.0];
FuzzerInjectionPoint(3);
    let v6 = ~v4[4];
FuzzerInjectionPoint(4);
    v6++;
FuzzerInjectionPoint(5);
    const v8 = -v6;
FuzzerInjectionPoint(6);
    const v9 = v4.dispose;
FuzzerInjectionPoint(7);
    try { v9.findLastIndex(); } catch (e) {}
FuzzerInjectionPoint(8);
    ~(v8 || v9);
FuzzerInjectionPoint(9);
    return a3;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v13 = f0(f0, f0, f0);
FuzzerInjectionPoint(12);
v13(v13, f0, f0, v13, f0);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);