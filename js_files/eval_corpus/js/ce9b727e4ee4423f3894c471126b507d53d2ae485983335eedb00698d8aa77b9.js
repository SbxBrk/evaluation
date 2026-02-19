
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    let v2 = -117.85125587123218;
FuzzerInjectionPoint(3);
    v2--;
FuzzerInjectionPoint(4);
    const v5 = new ArrayBuffer();
FuzzerInjectionPoint(5);
    const v7 = new DataView(v5);
FuzzerInjectionPoint(6);
    try { v7.setFloat32(v2); } catch (e) {}
FuzzerInjectionPoint(7);
    return f0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0(f0);
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);