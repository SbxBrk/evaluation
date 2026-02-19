
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

}
FuzzerInjectionPoint(3);
const v4 = [1000000000000.0,C3];
FuzzerInjectionPoint(4);
function f5() {
FuzzerInjectionPoint(5);
    return v4;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f6(a7) {
FuzzerInjectionPoint(8);
    return a7;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
Object.defineProperty(v4, "currency", { get: f5, set: f6 });
FuzzerInjectionPoint(11);
const v8 = [0.0];
FuzzerInjectionPoint(12);
v8.currencySign = v4;
FuzzerInjectionPoint(13);
class C9 {

    constructor(a11, a12, a13) {
FuzzerInjectionPoint(15);
        try { v8.toLocaleString(1000000000.0, a11); } catch (e) {}
FuzzerInjectionPoint(16);
    }

}
FuzzerInjectionPoint(18);
const v15 = new C9(v4);
FuzzerInjectionPoint(19);
v15.useGrouping = v15;
FuzzerInjectionPoint(20);
new C9(v8);
FuzzerInjectionPoint(21);
new C9(v15);