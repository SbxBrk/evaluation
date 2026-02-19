
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v2 = [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(3);
    const v4 = undefined >>> undefined;
FuzzerInjectionPoint(4);
    const v6 = (undefined << v4) ^ v4;
FuzzerInjectionPoint(5);
    v6 * v6;
FuzzerInjectionPoint(6);
    const v8 = {};
FuzzerInjectionPoint(7);
    const v10 = new Proxy(v2, v8);
FuzzerInjectionPoint(8);
    const v11 = v10.slice(f0, v6, v2, v8);
FuzzerInjectionPoint(9);
    let v12;
FuzzerInjectionPoint(10);
    try { v12 = v11.reduceRight(a1); } catch (e) {}
FuzzerInjectionPoint(11);
    return v12;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0(f0(f0));
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
f0(f0);
FuzzerInjectionPoint(16);