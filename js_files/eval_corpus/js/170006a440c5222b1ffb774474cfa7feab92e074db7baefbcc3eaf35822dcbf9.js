
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [16,-9,536870889,43647,8,536870887,-1073741824];
FuzzerInjectionPoint(2);
const v1 = [13437,-29547,-279460372];
FuzzerInjectionPoint(3);
const v2 = {};
FuzzerInjectionPoint(4);
const v4 = new Proxy(v0, v2);
FuzzerInjectionPoint(5);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(6);
    const v10 = Math.sqrt(v1);
FuzzerInjectionPoint(7);
    try { a6(); } catch (e) {}
FuzzerInjectionPoint(8);
    [a7,v10];
FuzzerInjectionPoint(9);
    v4[1425] /= a7;
FuzzerInjectionPoint(10);
    return v2;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f5(f5);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(14);
f5();
FuzzerInjectionPoint(15);