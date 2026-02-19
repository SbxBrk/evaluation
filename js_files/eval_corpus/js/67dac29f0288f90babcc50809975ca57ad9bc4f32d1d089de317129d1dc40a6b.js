
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = new C0();
FuzzerInjectionPoint(4);
const v2 = v1.toString();
FuzzerInjectionPoint(5);
v1[Symbol.toStringTag] = v2;
FuzzerInjectionPoint(6);
function f5(a6, a7) {
FuzzerInjectionPoint(7);
    const v8 = a6.constructor;
FuzzerInjectionPoint(8);
    try { v8(a7, a7); } catch (e) {}
FuzzerInjectionPoint(9);
    return f5;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f5(f5, v1);