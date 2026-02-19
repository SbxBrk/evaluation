
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1024n;
FuzzerInjectionPoint(2);
class C1 {

}
FuzzerInjectionPoint(4);
function f2(a3, a4) {
FuzzerInjectionPoint(5);
    a4[16] = a4;
FuzzerInjectionPoint(6);
    return a3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f5() {
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
function f6(a7) {
FuzzerInjectionPoint(11);
    v0 **= 7n;
FuzzerInjectionPoint(12);
    return C1;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
Object.defineProperty(C1, 16, { enumerable: true, get: f5, set: f6 });
FuzzerInjectionPoint(15);
class C9 {

    constructor(a11, a12) {
FuzzerInjectionPoint(17);
        f2(this, C1);
FuzzerInjectionPoint(18);
        f2(this, C1);
FuzzerInjectionPoint(19);
    }

}
FuzzerInjectionPoint(21);
new C9(C9, f6);
FuzzerInjectionPoint(22);
new C9();
FuzzerInjectionPoint(23);
new C9();