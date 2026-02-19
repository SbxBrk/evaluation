
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-Infinity,-866493.8562424364,0.2302026567827078,-1e-15,6.825610760069894e+306,5.587008465932311e+307,4.0,-1000.0,1000000000000.0];
FuzzerInjectionPoint(2);
const v3 = [2.220446049250313e-16,-1.0];
FuzzerInjectionPoint(3);
v3.unshift(Uint8Array);
FuzzerInjectionPoint(4);
function f5() {
FuzzerInjectionPoint(5);
    function f7(a8, a9, a10) {
FuzzerInjectionPoint(6);
        a9[5];
FuzzerInjectionPoint(7);
        a9.pop();
FuzzerInjectionPoint(8);
        return a10;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f7(4294967296n, v2);
FuzzerInjectionPoint(11);
    return f7(Uint32Array, v3);
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f5();
FuzzerInjectionPoint(14);
f5();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(16);
f5();
FuzzerInjectionPoint(17);