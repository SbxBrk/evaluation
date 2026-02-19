
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Date();
FuzzerInjectionPoint(2);
v1.setUTCSeconds(v1);
FuzzerInjectionPoint(3);
const v3 = v1.toJSON();
FuzzerInjectionPoint(4);
class C4 extends Date {

}
FuzzerInjectionPoint(6);
function f5() {
FuzzerInjectionPoint(7);
    return v3;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
C4[Symbol.toPrimitive] = f5;
FuzzerInjectionPoint(10);
new C4(C4);