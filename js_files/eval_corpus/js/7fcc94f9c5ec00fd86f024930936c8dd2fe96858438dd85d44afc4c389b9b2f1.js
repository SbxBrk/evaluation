
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5, a6) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
function f7(a8) {
FuzzerInjectionPoint(4);
    const v9 = a8 ?? a8;
FuzzerInjectionPoint(5);
    v9 ?? v9;
FuzzerInjectionPoint(6);
    class C11 {

    }
FuzzerInjectionPoint(8);
    try { C11.bind(); } catch (e) {}
FuzzerInjectionPoint(9);
    const v14 = Float32Array?.constructor;
FuzzerInjectionPoint(10);
    try { new v14(Date); } catch (e) {}
FuzzerInjectionPoint(11);
    const v16 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(12);
    v16[94] = Float32Array;
FuzzerInjectionPoint(13);
    Object.defineProperty(v16, 82, { writable: true, enumerable: true, value: v16 });
FuzzerInjectionPoint(14);
    v16.concat()[82];
FuzzerInjectionPoint(15);
    let v19;
FuzzerInjectionPoint(16);
    try { v19 = C11.constructor(f2); } catch (e) {}
FuzzerInjectionPoint(17);
    v19.length = v19;
FuzzerInjectionPoint(18);
    Int32Array[11] **= 256;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f7();
FuzzerInjectionPoint(21);
f7(f7);
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(23);
f7();