
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = 89231.63694782322 % 89231.63694782322;
FuzzerInjectionPoint(2);
let v2 = -117.85125587123218;
FuzzerInjectionPoint(3);
const v3 = v2--;
FuzzerInjectionPoint(4);
function f4(a5, a6) {
FuzzerInjectionPoint(5);
    const v8 = new ArrayBuffer();
FuzzerInjectionPoint(6);
    const v10 = new DataView(v8);
FuzzerInjectionPoint(7);
    try { v10.setFloat32(v2, v1, a5); } catch (e) {}
FuzzerInjectionPoint(8);
    return v3;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v12 = f4(f4, v3);
FuzzerInjectionPoint(11);
f4(v12, v1);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(13);
f4(v3, v12);
FuzzerInjectionPoint(14);