
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(4);
    const v3 = "p" + v1;
FuzzerInjectionPoint(5);
    C0[v3] = v1;
FuzzerInjectionPoint(6);
    class C4 {

    }
FuzzerInjectionPoint(8);
    const t7 = "name";
FuzzerInjectionPoint(9);
    t7[C4] **= v3;
FuzzerInjectionPoint(10);
}