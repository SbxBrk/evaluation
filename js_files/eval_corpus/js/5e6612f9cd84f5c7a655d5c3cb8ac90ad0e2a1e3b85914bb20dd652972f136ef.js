
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
class C2 extends C1 {

    static ["d"];

    static 16;

}
FuzzerInjectionPoint(7);
function f3() {
FuzzerInjectionPoint(8);
    return f3;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
C2[Symbol.toPrimitive] = f3;
FuzzerInjectionPoint(11);
const v6 = { ...C2 };