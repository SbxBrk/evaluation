
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    return 4096;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v5 = this.Float16Array;
FuzzerInjectionPoint(5);
const v11 = new SharedArrayBuffer(2162, { maxByteLength: 2162 });
FuzzerInjectionPoint(6);
const v12 = new Float64Array(v11);
FuzzerInjectionPoint(7);
v12.toString = f1;
FuzzerInjectionPoint(8);
v12[221] = v12;
FuzzerInjectionPoint(9);
v12.constructor = v5;
FuzzerInjectionPoint(10);
v12.slice();
FuzzerInjectionPoint(11);