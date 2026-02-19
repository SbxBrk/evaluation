
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(2);
    function f8() {
FuzzerInjectionPoint(3);
        return 2;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v9 = [-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0];
FuzzerInjectionPoint(6);
    try { v9.reduceRight(a7, Uint32Array); } catch (e) {}
FuzzerInjectionPoint(7);
    [Uint32Array,2,[2,Float64Array,Uint8Array,a7]];
FuzzerInjectionPoint(8);
    ([f8,v9,Uint8Array])[1];
FuzzerInjectionPoint(9);
    return f8;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f4();
FuzzerInjectionPoint(12);
f4();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(14);
f4(2, 2, Uint8Array);
FuzzerInjectionPoint(15);