
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Array {

    1409 = Array;

    set e(a3) {
FuzzerInjectionPoint(4);
        a3.fromAsync(this);
FuzzerInjectionPoint(5);
        this.splice(-30176845);
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
const v7 = new C1();
FuzzerInjectionPoint(9);
v7.e = C1;