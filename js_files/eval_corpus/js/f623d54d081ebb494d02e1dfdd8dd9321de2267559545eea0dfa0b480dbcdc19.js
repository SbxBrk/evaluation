
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = a3 ?? a3;
FuzzerInjectionPoint(3);
    const v8 = Array(a4);
FuzzerInjectionPoint(4);
    try { v8.findLast(Array, a2); } catch (e) {}
FuzzerInjectionPoint(5);
    Array(761323137);
FuzzerInjectionPoint(6);
    class C12 {

    }
FuzzerInjectionPoint(8);
    const v15 = new Proxy(C12, {});
FuzzerInjectionPoint(9);
    v15.propertyIsEnumerable();
FuzzerInjectionPoint(10);
    try { v8.findIndex(14); } catch (e) {}
FuzzerInjectionPoint(11);
    v8[103] = -0.0;
FuzzerInjectionPoint(12);
    return v5;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v19 = f1(f1, f1, f1);
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(17);
f1(v19, v19, 14);