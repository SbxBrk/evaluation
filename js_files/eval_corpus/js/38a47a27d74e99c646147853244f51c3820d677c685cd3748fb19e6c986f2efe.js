
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 extends Array {

    1409 = Array;

    set e(a5) {
FuzzerInjectionPoint(4);
        this.push(-7);
FuzzerInjectionPoint(5);
        this.splice(4);
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
const v8 = new C3();
FuzzerInjectionPoint(9);
for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(10);
    v8.e = C3;
FuzzerInjectionPoint(11);
}