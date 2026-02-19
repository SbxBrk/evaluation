
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v8 = new Uint8Array(33);
FuzzerInjectionPoint(2);
class C9 {

    static n(a11, a12) {
FuzzerInjectionPoint(4);
        this.toString();
FuzzerInjectionPoint(5);
        function* f14(a15, a16) {
FuzzerInjectionPoint(6);
            yield* 0;
FuzzerInjectionPoint(7);
            return a15;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
function f17() {
FuzzerInjectionPoint(12);
    v8.toSorted();
FuzzerInjectionPoint(13);
    new Date(0, 0, 0);
FuzzerInjectionPoint(14);
    return 0;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
C9.toString = f17;
FuzzerInjectionPoint(17);
C9.n();