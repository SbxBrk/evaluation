
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
class C3 {

}
FuzzerInjectionPoint(4);
C3.a = C3;
FuzzerInjectionPoint(5);
const v8 = new Uint32Array(3127);
FuzzerInjectionPoint(6);
function f10() {
FuzzerInjectionPoint(7);
    return v8;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f11(a12, a13, a14, a15) {
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
[f11,f10,...BigInt64Array] = f10();
FuzzerInjectionPoint(12);
const v17 = new Date(C3);
FuzzerInjectionPoint(13);
v17.setDate(v0);