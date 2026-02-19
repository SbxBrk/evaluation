
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    return a3;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    return 14;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1[Symbol.toPrimitive] = f4;
FuzzerInjectionPoint(8);
class C7 {

}
FuzzerInjectionPoint(10);
C7.propertyIsEnumerable(f1);