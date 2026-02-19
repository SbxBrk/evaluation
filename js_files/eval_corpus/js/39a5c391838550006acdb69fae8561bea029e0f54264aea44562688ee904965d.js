
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.b = a4;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v5 = new F2(-3.0);
FuzzerInjectionPoint(6);
new F2(0.3288305132159782);
FuzzerInjectionPoint(7);
function f7() {
FuzzerInjectionPoint(8);
    return v5;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
class C8 extends f7 {

    4294967295 = 0.3288305132159782;

}
FuzzerInjectionPoint(13);
new C8();