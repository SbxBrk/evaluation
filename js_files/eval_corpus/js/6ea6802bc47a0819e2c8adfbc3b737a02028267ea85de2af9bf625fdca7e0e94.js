
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return 1024;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v5 = constructor().Float16Array;
FuzzerInjectionPoint(5);
const v10 = new ArrayBuffer(1024, { maxByteLength: 268435441 });
FuzzerInjectionPoint(6);
const v11 = new Float32Array(v10);
FuzzerInjectionPoint(7);
v11.toString = f1;
FuzzerInjectionPoint(8);
v11[231] = v11;
FuzzerInjectionPoint(9);
v11.constructor = v5;
FuzzerInjectionPoint(10);
v11.slice();
FuzzerInjectionPoint(11);