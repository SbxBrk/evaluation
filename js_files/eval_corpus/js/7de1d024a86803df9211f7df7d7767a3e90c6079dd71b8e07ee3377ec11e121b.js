
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint8Array(33);
FuzzerInjectionPoint(2);
function f4(a5) {
FuzzerInjectionPoint(3);
    return 2747;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v3.valueOf = f4;
FuzzerInjectionPoint(6);
v3[32] = v3;
FuzzerInjectionPoint(7);
class C6 {

    static n(a8, a9) {
FuzzerInjectionPoint(9);
        this.toString(a9, a9);
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
function f11() {
FuzzerInjectionPoint(13);
    v3.toSorted();
FuzzerInjectionPoint(14);
    return f4;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
C6.toString = f11;
FuzzerInjectionPoint(17);
C6.n();