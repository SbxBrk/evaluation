
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v3 = [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(3);
    try { v3.some(); } catch (e) {}
FuzzerInjectionPoint(4);
    v3[0];
FuzzerInjectionPoint(5);
    const v6 = v3.pop();
FuzzerInjectionPoint(6);
    const v9 = new Proxy(v3, {});
FuzzerInjectionPoint(7);
    const v10 = v9.slice(4294967296);
FuzzerInjectionPoint(8);
    try { v10.reduceRight(a2); } catch (e) {}
FuzzerInjectionPoint(9);
    return v6;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1(f1);
FuzzerInjectionPoint(12);
f1(4294967296);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);