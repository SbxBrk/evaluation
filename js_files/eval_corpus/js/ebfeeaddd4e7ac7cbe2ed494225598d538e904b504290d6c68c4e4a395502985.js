
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v1 = f0.length;
FuzzerInjectionPoint(5);
const v6 = new SharedArrayBuffer(9, { maxByteLength: 2649272740 });
FuzzerInjectionPoint(6);
const v8 = new Int8Array(v6);
FuzzerInjectionPoint(7);
v8.indexOf(v1);
FuzzerInjectionPoint(8);