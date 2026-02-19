
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return -1635865559;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v6 = new SharedArrayBuffer(4096, { maxByteLength: 4096 });
FuzzerInjectionPoint(5);
const v9 = new Float64Array(v6);
FuzzerInjectionPoint(6);
const v10 = new Float32Array(v6);
FuzzerInjectionPoint(7);
v10[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(8);
v10[743] = v10;
FuzzerInjectionPoint(9);
v10.set(v9);
FuzzerInjectionPoint(10);