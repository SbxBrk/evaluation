
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-1000.0,918399.0803360892,52063.30225506611,-1000000.0,3.0,-1000000000.0,-1.287107812130606e+308,-649.2595174083544,358823.34471388557,-9.44757048503149];
FuzzerInjectionPoint(2);
const v2 = [2.220446049250313e-16,-1.0];
FuzzerInjectionPoint(3);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(4);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(5);
        a9[2] = f4;
FuzzerInjectionPoint(6);
        const v12 = a10 << a10;
FuzzerInjectionPoint(7);
        v12 * v12;
FuzzerInjectionPoint(8);
        return a9;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    try { f8(a7, 270761.71247727633); } catch (e) {}
FuzzerInjectionPoint(11);
    return f8(a6);
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f4(Uint8Array, v1);
FuzzerInjectionPoint(14);
f4(Uint8Array, v2);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(16);
f4(v2, Uint8Array);
FuzzerInjectionPoint(17);