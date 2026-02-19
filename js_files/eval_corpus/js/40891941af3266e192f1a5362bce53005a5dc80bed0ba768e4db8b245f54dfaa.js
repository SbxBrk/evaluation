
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
    const v10 = [0.699405043607596,v3];
FuzzerInjectionPoint(6);
    Reflect.apply(v2.unshift, v1, v10);
FuzzerInjectionPoint(7);
    function f13(a14, a15, a16) {
FuzzerInjectionPoint(8);
        a14.sort;
FuzzerInjectionPoint(9);
        a14.g = Uint8Array;
FuzzerInjectionPoint(10);
        return a7;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f13(a7);
FuzzerInjectionPoint(13);
    f13(v3);
FuzzerInjectionPoint(14);
    return f13;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f5(Uint8Array, v1);
FuzzerInjectionPoint(17);
f5(Uint8Array, v3);
FuzzerInjectionPoint(18);
f5(f5, Uint8Array);
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(20);
f5(v3, Uint8Array);
FuzzerInjectionPoint(21);