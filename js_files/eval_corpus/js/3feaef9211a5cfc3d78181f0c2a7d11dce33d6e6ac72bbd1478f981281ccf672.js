
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 0.7247239424886625;
FuzzerInjectionPoint(2);
let v2 = "function";
FuzzerInjectionPoint(3);
class C3 {

    constructor(a5, a6) {
FuzzerInjectionPoint(5);
        ({"c":v2,...v0} = a6);
FuzzerInjectionPoint(6);
        super.g = v2;
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
const v7 = new C3(v2, 3.0);
FuzzerInjectionPoint(10);
const v9 = d8.serializer;
FuzzerInjectionPoint(11);
const t10 = v9.serialize;
FuzzerInjectionPoint(12);
v9.deserialize(t10(v7));