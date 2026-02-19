
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -2147483649n;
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
    return C1;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
function f6(a7) {
FuzzerInjectionPoint(12);
    v0 **= 7n;
FuzzerInjectionPoint(13);
    return f5;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
Object.defineProperty(C1, 16, { enumerable: true, get: f5, set: f6 });
FuzzerInjectionPoint(16);
class C9 {

    constructor(a11, a12) {
FuzzerInjectionPoint(18);
        f2(this, C1);
FuzzerInjectionPoint(19);
        f2(this, C1);
FuzzerInjectionPoint(20);
    }

}
FuzzerInjectionPoint(22);
const v15 = new C9();
FuzzerInjectionPoint(23);
new C9(C9, v15);