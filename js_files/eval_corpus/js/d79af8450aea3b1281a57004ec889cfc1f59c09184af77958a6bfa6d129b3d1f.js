
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C3 extends F0 {

}
FuzzerInjectionPoint(6);
const v4 = [-1.7976931348623157e+308,2.0,1000.0,0.8604683919269327];
FuzzerInjectionPoint(7);
class C5 {

    constructor(a7) {
FuzzerInjectionPoint(9);
        const v9 = new ArrayBuffer(C5, C5);
FuzzerInjectionPoint(10);
        const v11 = new DataView(v9, C3, C3);
FuzzerInjectionPoint(11);
        return { value: v11 };
FuzzerInjectionPoint(12);
    }

}
FuzzerInjectionPoint(14);
C5.maxByteLength = v4;
FuzzerInjectionPoint(15);
const v13 = new C5(F0);
FuzzerInjectionPoint(16);
d8.serializer.serialize(v13);