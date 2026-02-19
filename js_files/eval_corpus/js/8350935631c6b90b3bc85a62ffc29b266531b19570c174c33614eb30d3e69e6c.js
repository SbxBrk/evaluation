
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v1 = [-865879.4747004735];
FuzzerInjectionPoint(5);
function f2() {
FuzzerInjectionPoint(6);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(7);
        Int32Array.toString = f0;
FuzzerInjectionPoint(8);
        v1.__proto__.pop(Int32Array, Int32Array);
FuzzerInjectionPoint(9);
        const v7 = [];
FuzzerInjectionPoint(10);
        v7[0] = v7;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return v1;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(17);
f2();
FuzzerInjectionPoint(18);