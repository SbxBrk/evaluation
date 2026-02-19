
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    class C3 extends Int8Array {

    }
FuzzerInjectionPoint(4);
    const v4 = new C3();
FuzzerInjectionPoint(5);
    const v5 = v4.length;
FuzzerInjectionPoint(6);
    const v6 = {};
FuzzerInjectionPoint(7);
    let v7;
FuzzerInjectionPoint(8);
    try { v7 = v6(v5); } catch (e) {}
FuzzerInjectionPoint(9);
    return v7;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v8 = f0(f0);
FuzzerInjectionPoint(12);
f0(f0);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
f0(v8);