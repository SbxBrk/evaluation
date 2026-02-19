
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v1 = [3,-1073741824,3,-63940,10000];
FuzzerInjectionPoint(5);
const v2 = [-10,-1];
FuzzerInjectionPoint(6);
function f4(a5) {
FuzzerInjectionPoint(7);
    const v6 = typeof v1;
FuzzerInjectionPoint(8);
    let v7 = "string";
FuzzerInjectionPoint(9);
    const v8 = v6 === v7;
FuzzerInjectionPoint(10);
    v2.some(f0, v7);
FuzzerInjectionPoint(11);
    v7 = "eTr";
FuzzerInjectionPoint(12);
    return v8;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f4();
FuzzerInjectionPoint(15);
f4(v1);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(17);
f4(f0);
FuzzerInjectionPoint(18);