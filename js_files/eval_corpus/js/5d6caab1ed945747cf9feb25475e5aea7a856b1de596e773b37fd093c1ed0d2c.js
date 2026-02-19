
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 extends Array {

    1409 = -1773973477;

    set e(a4) {
FuzzerInjectionPoint(4);
        this.splice(-30176845);
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
const v7 = new C2();
FuzzerInjectionPoint(8);
for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(9);
    v7.e = C2;
FuzzerInjectionPoint(10);
}