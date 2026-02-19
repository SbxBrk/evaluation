
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1000.0,918399.0803360892,52063.30225506611,-1000000.0,3.0,-1000000000.0,-1.287107812130606e+308,-649.2595174083544,358823.34471388557,-9.44757048503149];
FuzzerInjectionPoint(2);
const v1 = [-Infinity,-866493.8562424364,0.2302026567827078,-1e-15,6.825610760069894e+306,5.587008465932311e+307,4.0,-1000.0,1000000000000.0];
FuzzerInjectionPoint(3);
const v2 = [2.220446049250313e-16,-1.0];
FuzzerInjectionPoint(4);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(5);
    a6[0] = a6;
FuzzerInjectionPoint(6);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(7);
        a9[6] = a9;
FuzzerInjectionPoint(8);
        const v12 = a10[4];
FuzzerInjectionPoint(9);
        try { a9.every(); } catch (e) {}
FuzzerInjectionPoint(10);
        try { a10.reduceRight(a9, v12, f8); } catch (e) {}
FuzzerInjectionPoint(11);
        return a7;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f8(a6, v1);
FuzzerInjectionPoint(14);
    f8(v2, v2);
FuzzerInjectionPoint(15);
    return a6;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f4(Uint8Array, v0);
FuzzerInjectionPoint(18);
f4(Uint8Array, v2);
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(20);
f4(v2, Uint8Array);
FuzzerInjectionPoint(21);