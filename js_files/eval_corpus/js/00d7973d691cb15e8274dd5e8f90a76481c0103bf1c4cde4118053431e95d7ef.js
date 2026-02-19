
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigUint64Array(14, 14, 14);
FuzzerInjectionPoint(2);
class C3 {

}
FuzzerInjectionPoint(4);
function f4(a5, a6) {
FuzzerInjectionPoint(5);
    let v7;
FuzzerInjectionPoint(6);
    try { v7 = a5.isPrototypeOf(a5); } catch (e) {}
FuzzerInjectionPoint(7);
    try { Map.call(v2); } catch (e) {}
FuzzerInjectionPoint(8);
    function f10(a11, a12) {
FuzzerInjectionPoint(9);
        return a11;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f10(14, v7);
FuzzerInjectionPoint(12);
    return v2;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f4(C3);
FuzzerInjectionPoint(15);
class C15 {

    constructor(a17, a18) {
FuzzerInjectionPoint(17);
        this.e(v2);
FuzzerInjectionPoint(18);
        %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(19);
    }

    e = f4;

}
FuzzerInjectionPoint(22);
new C15(v2, C15);
FuzzerInjectionPoint(23);
new C15();