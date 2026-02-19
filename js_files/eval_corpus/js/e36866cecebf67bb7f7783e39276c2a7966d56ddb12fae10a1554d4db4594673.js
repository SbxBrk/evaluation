
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    let v4 = -117.85125587123218;
FuzzerInjectionPoint(3);
    v4--;
FuzzerInjectionPoint(4);
    function f6(a7, a8) {
FuzzerInjectionPoint(5);
        const v10 = new ArrayBuffer(a7, a1);
FuzzerInjectionPoint(6);
        const v12 = new DataView(v10);
FuzzerInjectionPoint(7);
        try { v12.setFloat32(v4, 89231.63694782322, a7); } catch (e) {}
FuzzerInjectionPoint(8);
        return ArrayBuffer;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f6();
FuzzerInjectionPoint(11);
    f6();
FuzzerInjectionPoint(12);
    %OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(13);
    f6();
FuzzerInjectionPoint(14);
    return f6;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0(f0, f0);
FuzzerInjectionPoint(17);