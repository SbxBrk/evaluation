
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Int32Array();
FuzzerInjectionPoint(2);
function f5(a6) {
FuzzerInjectionPoint(3);
    return BigInt64Array !== a6;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v4.constructor = f5;
FuzzerInjectionPoint(6);
function f8(a9, a10, a11) {
FuzzerInjectionPoint(7);
    const t6 = a10.constructor;
FuzzerInjectionPoint(8);
    t6();
FuzzerInjectionPoint(9);
    return a10;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f8.constructor = f5;
FuzzerInjectionPoint(12);
f8(4, f8);
FuzzerInjectionPoint(13);
f8(v4, v4);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(15);
f8(Set, BigInt64Array);
FuzzerInjectionPoint(16);