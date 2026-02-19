
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-1000.0,918399.0803360892,52063.30225506611,-1000000.0,3.0,-1000000000.0,-1.287107812130606e+308,-649.2595174083544,358823.34471388557,-9.44757048503149];
FuzzerInjectionPoint(2);
const v2 = [-Infinity,-866493.8562424364,0.2302026567827078,-1e-15,6.825610760069894e+306,5.587008465932311e+307,4.0,-1000.0,1000000000000.0];
FuzzerInjectionPoint(3);
const v3 = [2.220446049250313e-16,-1.0];
FuzzerInjectionPoint(4);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(5);
    function f9(a10, a11, a12) {
FuzzerInjectionPoint(6);
        a10[6] = a10;
FuzzerInjectionPoint(7);
        a11[4];
FuzzerInjectionPoint(8);
        return f5;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    let v14;
FuzzerInjectionPoint(11);
    try { v14 = f9(a8, 270761.71247727633); } catch (e) {}
FuzzerInjectionPoint(12);
    f9(a7, v2);
FuzzerInjectionPoint(13);
    f9(v3, v3);
FuzzerInjectionPoint(14);
    return v14;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f5(Uint8Array, v1);
FuzzerInjectionPoint(17);
f5(Uint8Array, v3);
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(19);
f5(v3, Uint8Array);
FuzzerInjectionPoint(20);