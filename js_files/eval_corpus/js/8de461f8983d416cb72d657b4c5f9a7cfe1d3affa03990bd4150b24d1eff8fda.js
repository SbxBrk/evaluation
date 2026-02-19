
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    return a3;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v5 = new Float32Array(Float32Array, 16n);
FuzzerInjectionPoint(5);
class C6 {

}
FuzzerInjectionPoint(7);
class C7 extends C6 {

}
FuzzerInjectionPoint(9);
const v8 = new C7();
FuzzerInjectionPoint(10);
v5[v8] = 16n instanceof f1;