
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let v4 = 34;
FuzzerInjectionPoint(3);
    v4--;
FuzzerInjectionPoint(4);
    let v6 = 13;
FuzzerInjectionPoint(5);
    v6--;
FuzzerInjectionPoint(6);
    const v10 = [v4,v6,v6];
FuzzerInjectionPoint(7);
    const v12 = Reflect.apply(String.fromCodePoint, String, v10);
FuzzerInjectionPoint(8);
    const v14 = WeakMap.constructor;
FuzzerInjectionPoint(9);
    try { v14(v12); } catch (e) {}
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
class C16 extends f0 {

}
FuzzerInjectionPoint(14);
new C16();