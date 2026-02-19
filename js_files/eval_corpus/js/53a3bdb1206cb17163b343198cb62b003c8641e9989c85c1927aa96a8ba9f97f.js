
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = new BigInt64Array();
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    const v5 = Array();
FuzzerInjectionPoint(4);
    const v6 = [-1000000000000.0,2.0,-1e-15,-5.0050640670918645];
FuzzerInjectionPoint(5);
    function f7(a8, a9) {
FuzzerInjectionPoint(6);
        a8[1] = a3;
FuzzerInjectionPoint(7);
        a8[1] = a8;
FuzzerInjectionPoint(8);
        return BigInt64Array;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    try { f7(v1, BigInt64Array); } catch (e) {}
FuzzerInjectionPoint(11);
    f7(v5);
FuzzerInjectionPoint(12);
    return f7(v6);
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f2(f2(BigInt64Array));
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(16);
f2();
FuzzerInjectionPoint(17);
({"buffer":BigInt64Array,...v1} = v1);
FuzzerInjectionPoint(18);