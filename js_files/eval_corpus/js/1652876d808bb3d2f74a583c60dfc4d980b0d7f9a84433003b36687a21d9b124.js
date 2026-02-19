
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-Infinity,-866493.8562424364,0.2302026567827078,-1e-15,6.825610760069894e+306,5.587008465932311e+307,4.0,-1000.0,1000000000000.0];
FuzzerInjectionPoint(2);
const v2 = [2.220446049250313e-16,-1.0];
FuzzerInjectionPoint(3);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(4);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(5);
        a9[8] = a9;
FuzzerInjectionPoint(6);
        a10[0] = a10;
FuzzerInjectionPoint(7);
        try { a9.every(a10, a6, a10, 128); } catch (e) {}
FuzzerInjectionPoint(8);
        let v13;
FuzzerInjectionPoint(9);
        try { v13 = a10.reduceRight(); } catch (e) {}
FuzzerInjectionPoint(10);
        return v13;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f8(a6, v1);
FuzzerInjectionPoint(13);
    f8(v2, v2);
FuzzerInjectionPoint(14);
    return a7;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f4(Uint8Array, 128);
FuzzerInjectionPoint(17);
f4(Uint8Array, v2);
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(19);
f4(v2, Uint8Array);
FuzzerInjectionPoint(20);