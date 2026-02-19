
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Date();
FuzzerInjectionPoint(2);
const v2 = v1.toJSON();
FuzzerInjectionPoint(3);
class C3 extends Date {

}
FuzzerInjectionPoint(5);
function f4() {
FuzzerInjectionPoint(6);
    return v2;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
C3[Symbol.toPrimitive] = f4;
FuzzerInjectionPoint(9);
new C3(C3);