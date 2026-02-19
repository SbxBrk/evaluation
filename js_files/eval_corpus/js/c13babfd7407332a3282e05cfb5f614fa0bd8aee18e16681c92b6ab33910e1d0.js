
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return 830631.1747170785;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
let v2 = [f1];
FuzzerInjectionPoint(5);
v2.toString = f1;
FuzzerInjectionPoint(6);
const v3 = ++v2;
FuzzerInjectionPoint(7);
const v7 = new ArrayBuffer(1024, { maxByteLength: 1024 });
FuzzerInjectionPoint(8);
const v9 = new Uint32Array(v7);
FuzzerInjectionPoint(9);
v9.lastIndexOf(v3);
FuzzerInjectionPoint(10);