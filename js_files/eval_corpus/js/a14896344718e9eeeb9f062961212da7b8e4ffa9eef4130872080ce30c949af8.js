
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [1073741825,5,-943,-4294967295,-8,-63547,6,536870887];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    return -1000000000000.0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v1.valueOf = f2;
FuzzerInjectionPoint(6);
Float32Array[1] = v1;
FuzzerInjectionPoint(7);
const v4 = new Float32Array(Float32Array);
FuzzerInjectionPoint(8);
new Int32Array(v4);
FuzzerInjectionPoint(9);