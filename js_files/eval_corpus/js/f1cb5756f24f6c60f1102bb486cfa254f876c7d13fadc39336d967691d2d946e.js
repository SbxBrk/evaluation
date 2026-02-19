
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [642.0096080265992,-5.781232478392731e+307,1000000000000.0,-751046.7547856743];
FuzzerInjectionPoint(2);
class C1 {

    constructor(a3) {
FuzzerInjectionPoint(4);
        const v5 = new ArrayBuffer(C1, C1);
FuzzerInjectionPoint(5);
        const v7 = new DataView(v5);
FuzzerInjectionPoint(6);
        return { value: v7 };
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
C1.maxByteLength = v0;
FuzzerInjectionPoint(10);
const v9 = new C1(v0);
FuzzerInjectionPoint(11);
d8.serializer.serialize(v9);