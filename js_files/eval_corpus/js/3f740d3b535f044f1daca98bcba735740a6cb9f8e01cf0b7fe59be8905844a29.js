
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v8 = [34,13,13];
FuzzerInjectionPoint(3);
    const v10 = Reflect.apply(String.fromCodePoint, String, v8);
FuzzerInjectionPoint(4);
    const v12 = WeakMap.constructor;
FuzzerInjectionPoint(5);
    try { v12(v10); } catch (e) {}
FuzzerInjectionPoint(6);
    return a2;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
class C14 extends f0 {

}
FuzzerInjectionPoint(10);
new C14();