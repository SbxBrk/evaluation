
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-1000.0,918399.0803360892,52063.30225506611,-1000000.0,3.0,-1000000000.0,-1.287107812130606e+308,-649.2595174083544,358823.34471388557,-9.44757048503149];
FuzzerInjectionPoint(2);
const v3 = [-Infinity,-866493.8562424364,0.2302026567827078,-1e-15,6.825610760069894e+306,5.587008465932311e+307,4.0,-1000.0,1000000000000.0];
FuzzerInjectionPoint(3);
const v4 = [2.220446049250313e-16,-1.0];
FuzzerInjectionPoint(4);
const v5 = v4.unshift(Uint8Array);
FuzzerInjectionPoint(5);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(6);
    function f10(a11, a12, a13) {
FuzzerInjectionPoint(7);
        a12.pop(Uint8Array, a9, v5, a9, a7);
FuzzerInjectionPoint(8);
        try { a11.every(); } catch (e) {}
FuzzerInjectionPoint(9);
        a11.g = Uint8Array;
FuzzerInjectionPoint(10);
        return a8;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f10(a8, v3);
FuzzerInjectionPoint(13);
    f10(Uint32Array, v4);
FuzzerInjectionPoint(14);
    return v5;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f6(Uint8Array, v2);
FuzzerInjectionPoint(17);
f6(Uint8Array, v4);
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(19);
f6(v4, Uint8Array);
FuzzerInjectionPoint(20);