
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int8Array(Int8Array);
FuzzerInjectionPoint(2);
const v2 = v1.constructor;
FuzzerInjectionPoint(3);
const v3 = new v2(Int8Array, v2, v2);
FuzzerInjectionPoint(4);
const v4 = [-Infinity,-866493.8562424364,0.2302026567827078,-1e-15,6.825610760069894e+306,5.587008465932311e+307,4.0,-1000.0,1000000000000.0];
FuzzerInjectionPoint(5);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(6);
    v3[536870889] %= 512;
FuzzerInjectionPoint(7);
    const v10 = v4.toLocaleString();
FuzzerInjectionPoint(8);
    v10.split(v4, v10);
FuzzerInjectionPoint(9);
    return a9;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f6(v2, v3, f6(512, 512, 512));
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(13);
f6(Int8Array, v3, Int8Array);
FuzzerInjectionPoint(14);