
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(21, { maxByteLength: 21 });
FuzzerInjectionPoint(2);
const v5 = [-Infinity,-1.7976931348623157e+308,-1e-15,-1.1265376545989535e+308];
FuzzerInjectionPoint(3);
const v7 = new Float32Array(v4);
FuzzerInjectionPoint(4);
v7.set(v5);
FuzzerInjectionPoint(5);
const v9 = new Float32Array(v4);
FuzzerInjectionPoint(6);
function f10() {
FuzzerInjectionPoint(7);
    return SharedArrayBuffer;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f11() {
FuzzerInjectionPoint(10);
    return v9;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f10[Symbol.species] = f11;
FuzzerInjectionPoint(13);
v9.constructor = f10;
FuzzerInjectionPoint(14);
v9.slice();
FuzzerInjectionPoint(15);