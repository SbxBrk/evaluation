
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = new ArrayBuffer(a3, a2);
FuzzerInjectionPoint(3);
    const v7 = new DataView(v5);
FuzzerInjectionPoint(4);
    let v8;
FuzzerInjectionPoint(5);
    try { v8 = v7.getFloat16(); } catch (e) {}
FuzzerInjectionPoint(6);
    const t5 = {};
FuzzerInjectionPoint(7);
    t5.a = "-4294967296";
FuzzerInjectionPoint(8);
    const t7 = {};
FuzzerInjectionPoint(9);
    t7.g = v8;
FuzzerInjectionPoint(10);
    return f1;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);