
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Array {

    1409 = Array;

    set e(a3) {
FuzzerInjectionPoint(4);
        this.splice(C1, a3, this, this, Array, this, Array).concat();
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
const v6 = new C1();
FuzzerInjectionPoint(8);
v6.e = C1;