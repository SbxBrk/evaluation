
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 extends Float32Array {

}
FuzzerInjectionPoint(3);
new C3();
FuzzerInjectionPoint(4);
for (let v6 = 0; v6 < 50; v6++) {
FuzzerInjectionPoint(5);
    const v10 = Array(139);
FuzzerInjectionPoint(6);
    v10.fill();
FuzzerInjectionPoint(7);
    class C12 {

        g = v10;

    }
FuzzerInjectionPoint(10);
    const v13 = new C12();
FuzzerInjectionPoint(11);
    d8.serializer.serialize(v13);
FuzzerInjectionPoint(12);
}