
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Uint8Array {

}
FuzzerInjectionPoint(3);
const v2 = new C1();
FuzzerInjectionPoint(4);
function f3(a4) {
FuzzerInjectionPoint(5);
    const v6 = new Int8Array();
FuzzerInjectionPoint(6);
    v6[v2] &= a4;
FuzzerInjectionPoint(7);
    const v7 = {};
FuzzerInjectionPoint(8);
    v7.toJSON = v6;
FuzzerInjectionPoint(9);
    JSON.parse(JSON.stringify(v7));
FuzzerInjectionPoint(10);
    return v7;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f3(f3);
FuzzerInjectionPoint(13);
f3();