
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(5);
    return f2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(8);
let v8 = 9;
FuzzerInjectionPoint(9);
v8--;
FuzzerInjectionPoint(10);
v8--;
FuzzerInjectionPoint(11);
const v11 = new SharedArrayBuffer(v8);
FuzzerInjectionPoint(12);
const v12 = new Int8Array(v11);
FuzzerInjectionPoint(13);
new Uint8Array(v12);
FuzzerInjectionPoint(14);