
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [9,39991,10];
FuzzerInjectionPoint(2);
const v3 = Float32Array.prototype;
FuzzerInjectionPoint(3);
function f4(a5) {
FuzzerInjectionPoint(4);
    return -16;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v3.valueOf = f4;
FuzzerInjectionPoint(7);
const v7 = new Float32Array(113);
FuzzerInjectionPoint(8);
v7[110] = v7;
FuzzerInjectionPoint(9);
v7.set(v0);
FuzzerInjectionPoint(10);
v7[15] = v7;
FuzzerInjectionPoint(11);
v7.toSorted();
FuzzerInjectionPoint(12);