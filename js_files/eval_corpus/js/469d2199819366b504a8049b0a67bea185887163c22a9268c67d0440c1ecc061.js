
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2.0,-3.0,-1.5563668344044e+308,1.0,5.0,3.869370631049619e+305,7.5153224225198265];
FuzzerInjectionPoint(2);
const v1 = [0.2678707637630633,-1.3983637023914497,NaN,1.2469824918650634e+308,2.0,0.7388393795802738];
FuzzerInjectionPoint(3);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
    function f6(a7, a8, a9) {
FuzzerInjectionPoint(5);
        class C10 {

        }
FuzzerInjectionPoint(7);
        `bigint${Math}b${C10}boolean`;
FuzzerInjectionPoint(8);
        +f6;
FuzzerInjectionPoint(9);
        a9++;
FuzzerInjectionPoint(10);
        return a4;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    let v15 = WebAssembly.JSTag;
FuzzerInjectionPoint(13);
    f6(a5, v1, v15);
FuzzerInjectionPoint(14);
    %PrepareFunctionForOptimization(f6);
FuzzerInjectionPoint(15);
    f6(f6(a5, v1, v15), v15, v1);
FuzzerInjectionPoint(16);
    %OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(17);
    f6(a5, v1, v15);
FuzzerInjectionPoint(18);
    f6();
FuzzerInjectionPoint(19);
    v0.flat();
FuzzerInjectionPoint(20);
    function f22(a23) {
FuzzerInjectionPoint(21);
        return v1;
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    f22.g = f22;
FuzzerInjectionPoint(24);
    return a3;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f2(f2(v0, f2, v1), v1, f2);
FuzzerInjectionPoint(27);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(28);
f2();