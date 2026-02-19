
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-6.607320511870746e+306,690.9652711922431,-1000.0,1000000.0,0.12664223323362,0.21543686217853053,0.0,-1000.0];
FuzzerInjectionPoint(2);
const v2 = new BigUint64Array();
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    function f4(a5) {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v7 = !v2.length;
FuzzerInjectionPoint(7);
    new Proxy(v0, { preventExtensions: f4 });
FuzzerInjectionPoint(8);
    return v7;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f3();
FuzzerInjectionPoint(11);
f3();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(13);
f3();
FuzzerInjectionPoint(14);