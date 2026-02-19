
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = -117.85125587123218;
FuzzerInjectionPoint(2);
v1--;
FuzzerInjectionPoint(3);
function f3(a4, a5) {
FuzzerInjectionPoint(4);
    const v7 = new ArrayBuffer();
FuzzerInjectionPoint(5);
    const v9 = new DataView(v7);
FuzzerInjectionPoint(6);
    try { v9.setFloat32(v1, 89231.63694782322, a4); } catch (e) {}
FuzzerInjectionPoint(7);
    return a4;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f3();
FuzzerInjectionPoint(10);
f3();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(12);
f3();
FuzzerInjectionPoint(13);