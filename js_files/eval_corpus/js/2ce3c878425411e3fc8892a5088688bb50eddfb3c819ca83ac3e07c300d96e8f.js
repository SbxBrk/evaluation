
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1000000000000.0;
FuzzerInjectionPoint(2);
const v1 = v0--;
FuzzerInjectionPoint(3);
function f3(a4) {
FuzzerInjectionPoint(4);
    const v8 = -1000000.0 + ((1073741824 - 1073741824) + v0);
FuzzerInjectionPoint(5);
    let v9 = new WebAssembly.Global({ value: "i64", mutable: false }, -536870912n);
FuzzerInjectionPoint(6);
    v8 >>> 3;
FuzzerInjectionPoint(7);
    return v8;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f3(f3());
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(11);
f3(v1);
FuzzerInjectionPoint(12);