
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v1 = [-6,50995,-28371,-2147483647,9007199254740991,-865151055,-665152565,-7817,-4294967295];
FuzzerInjectionPoint(5);
const v3 = [536870912,4];
FuzzerInjectionPoint(6);
const v4 = v3 >> BigInt64Array;
FuzzerInjectionPoint(7);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(8);
    v1.slice(v4, f0);
FuzzerInjectionPoint(9);
    return a8;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f5(v3, BigInt64Array, BigInt64Array);
FuzzerInjectionPoint(12);
f5();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(14);
f5();
FuzzerInjectionPoint(15);