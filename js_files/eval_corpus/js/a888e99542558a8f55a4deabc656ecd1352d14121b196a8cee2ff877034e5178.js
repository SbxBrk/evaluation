
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1000000000000.0;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
let v2 = -1000000.0;
FuzzerInjectionPoint(4);
v2++;
FuzzerInjectionPoint(5);
function f4(a5) {
FuzzerInjectionPoint(6);
    const v7 = v2 + v0;
FuzzerInjectionPoint(7);
    const v9 = (v2 % 1073741824) + v7;
FuzzerInjectionPoint(8);
    let v10 = new WebAssembly.Global({ value: "i64", mutable: false }, -536870912n);
FuzzerInjectionPoint(9);
    v9 >>> 3;
FuzzerInjectionPoint(10);
    return v0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f4();
FuzzerInjectionPoint(13);
const v14 = f4();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(15);
f4(v14);
FuzzerInjectionPoint(16);