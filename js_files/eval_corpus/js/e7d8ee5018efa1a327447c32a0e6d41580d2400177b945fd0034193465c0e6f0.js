
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = 2211 ? WeakSet : 2211;
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    ([536870912,4])[1];
FuzzerInjectionPoint(4);
    const v8 = { __proto__: null, c: v2, 128: BigInt64Array };
FuzzerInjectionPoint(5);
    return f4;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f4();
FuzzerInjectionPoint(8);
f4();
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(10);
f4();
FuzzerInjectionPoint(11);