
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint32Array(Uint32Array, Uint32Array, Uint32Array);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    return v1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
let v4 = undefined;
FuzzerInjectionPoint(6);
[v4,f3,...BigInt64Array] = f3();
FuzzerInjectionPoint(7);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(8);
    const v10 = { __proto__: BigInt64Array };
FuzzerInjectionPoint(9);
    return f3;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v11 = f6();
FuzzerInjectionPoint(12);
f6(v11, v11, v11);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(14);
f6(f6, f3, v1);
FuzzerInjectionPoint(15);