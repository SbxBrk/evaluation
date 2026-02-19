
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = [952.6884183429017,0.0];
FuzzerInjectionPoint(4);
class C2 extends C0 {

}
FuzzerInjectionPoint(6);
const v3 = new C2();
FuzzerInjectionPoint(7);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(8);
    const v8 = a6 / a6;
FuzzerInjectionPoint(9);
    let v9 = {};
FuzzerInjectionPoint(10);
    let v10 = v1.splice(C2, C0, C0, a5, v3);
FuzzerInjectionPoint(11);
    [,,v9,...v10] = v1;
FuzzerInjectionPoint(12);
    v9.b = v8;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f4();
FuzzerInjectionPoint(15);
f4();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(17);
f4();