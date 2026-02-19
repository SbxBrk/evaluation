
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-6,50995,-28371,-2147483647,9007199254740991,-865151055,-665152565,-7817,-4294967295];
FuzzerInjectionPoint(2);
const v2 = [536870912,4];
FuzzerInjectionPoint(3);
const v3 = v2 >> BigInt64Array;
FuzzerInjectionPoint(4);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(5);
    v0.slice(v3, v3);
FuzzerInjectionPoint(6);
    return v3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f4(v3, v2, f4);
FuzzerInjectionPoint(9);
f4();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(11);
f4();
FuzzerInjectionPoint(12);