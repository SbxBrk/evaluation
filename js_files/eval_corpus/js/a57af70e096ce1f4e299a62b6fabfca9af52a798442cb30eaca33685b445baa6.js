
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    class C3 extends Float32Array {

    }
FuzzerInjectionPoint(4);
    const v4 = new C3();
FuzzerInjectionPoint(5);
    const v5 = v4.length;
FuzzerInjectionPoint(6);
    const v6 = {};
FuzzerInjectionPoint(7);
    try { v6(v5); } catch (e) {}
FuzzerInjectionPoint(8);
    return v6;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
f1(Float32Array);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(13);
f1(Float32Array);