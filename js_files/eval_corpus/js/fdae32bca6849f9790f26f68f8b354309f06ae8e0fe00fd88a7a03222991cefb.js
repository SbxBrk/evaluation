
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(16);
FuzzerInjectionPoint(2);
const v3 = v2.length;
FuzzerInjectionPoint(3);
let v4 = new Int32Array();
FuzzerInjectionPoint(4);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(5);
    const v12 = Array(Int16Array);
FuzzerInjectionPoint(6);
    v12.reduceRight(f7);
FuzzerInjectionPoint(7);
    Array(v3);
FuzzerInjectionPoint(8);
    v4++;
FuzzerInjectionPoint(9);
    v12[103] = 3;
FuzzerInjectionPoint(10);
    return Array;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f7();
FuzzerInjectionPoint(13);
f7();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(15);
f7(v2, v4, v2);
FuzzerInjectionPoint(16);