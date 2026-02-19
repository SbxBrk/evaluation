
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(4);
    let v5 = 34;
FuzzerInjectionPoint(5);
    v5--;
FuzzerInjectionPoint(6);
    let v7 = 13;
FuzzerInjectionPoint(7);
    v7--;
FuzzerInjectionPoint(8);
    const v11 = [v5,v7];
FuzzerInjectionPoint(9);
    const v13 = Reflect.apply(String.fromCodePoint, a4, v11);
FuzzerInjectionPoint(10);
    const t9 = C0.constructor;
FuzzerInjectionPoint(11);
    t9(v13);
FuzzerInjectionPoint(12);
    return f1;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
try { f1(); } catch (e) {}