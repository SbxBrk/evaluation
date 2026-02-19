
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [512,512,512];
FuzzerInjectionPoint(2);
const v2 = [v1,v1,v1];
FuzzerInjectionPoint(3);
function f3(a4) {
FuzzerInjectionPoint(4);
    new BigInt64Array(512 >> a4);
FuzzerInjectionPoint(5);
    new Int8Array();
FuzzerInjectionPoint(6);
    try { Uint8Array(v2, v1, a4); } catch (e) {}
FuzzerInjectionPoint(7);
    new Uint8Array();
FuzzerInjectionPoint(8);
    Number.isNaN(a4);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f3();
FuzzerInjectionPoint(11);
f3();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(13);
f3(v2);
FuzzerInjectionPoint(14);