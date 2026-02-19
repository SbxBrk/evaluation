
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ("63515").constructor;
FuzzerInjectionPoint(2);
const v2 = v1.fromCodePoint("63515");
FuzzerInjectionPoint(3);
function f3(a4, a5) {
FuzzerInjectionPoint(4);
    return v2;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v6 = [v1];
FuzzerInjectionPoint(7);
v6[Symbol.toPrimitive] = f3;
FuzzerInjectionPoint(8);
const v9 = { [v6]: v6 };
FuzzerInjectionPoint(9);
class C11 {

    constructor(a13, a14) {
FuzzerInjectionPoint(11);
        super.g = "function";
FuzzerInjectionPoint(12);
    }

}
FuzzerInjectionPoint(14);
const v15 = new C11(v6, f3);
FuzzerInjectionPoint(15);
const v17 = d8.serializer;
FuzzerInjectionPoint(16);
const t15 = v17.serialize;
FuzzerInjectionPoint(17);
v17.deserialize(t15(v15));