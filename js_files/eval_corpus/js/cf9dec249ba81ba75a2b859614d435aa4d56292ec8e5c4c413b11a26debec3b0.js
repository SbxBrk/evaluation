
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Set();
FuzzerInjectionPoint(2);
const v3 = v1.entries().__proto__;
FuzzerInjectionPoint(3);
class C4 {

    constructor(a6) {
FuzzerInjectionPoint(5);
        return v3;
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
const v7 = new C4(v1);
FuzzerInjectionPoint(9);
const t8 = d8.serializer.serialize;
FuzzerInjectionPoint(10);
t8(v7);