
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3, a4) {
FuzzerInjectionPoint(2);
    return a2;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f5(a6) {
FuzzerInjectionPoint(5);
    a6 ?? a6;
FuzzerInjectionPoint(6);
    class C8 {

    }
FuzzerInjectionPoint(8);
    const v10 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(9);
    v10[94] = Float32Array;
FuzzerInjectionPoint(10);
    Object.defineProperty(v10, 82, { writable: true, enumerable: true, value: v10 });
FuzzerInjectionPoint(11);
    v10.concat();
FuzzerInjectionPoint(12);
    try { C8.constructor(f0); } catch (e) {}
FuzzerInjectionPoint(13);
    Int32Array[11] **= 256;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f5();
FuzzerInjectionPoint(16);
f5(f5);
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(18);
f5();