
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    try { Array.of(Array); } catch (e) {}
FuzzerInjectionPoint(3);
    try { new Array(1000000000.0); } catch (e) {}
FuzzerInjectionPoint(4);
    const v8 = Array();
FuzzerInjectionPoint(5);
    let v9;
FuzzerInjectionPoint(6);
    try { v9 = v8.reduceRight(a2); } catch (e) {}
FuzzerInjectionPoint(7);
    v9 ?? v9;
FuzzerInjectionPoint(8);
    try { v8.findIndex(f1, a2); } catch (e) {}
FuzzerInjectionPoint(9);
    return a2;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v12 = f1(f1);
FuzzerInjectionPoint(12);
v12(f1, f1, v12, v12);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(14);
f1(f1, v12, 1000000000.0);
FuzzerInjectionPoint(15);