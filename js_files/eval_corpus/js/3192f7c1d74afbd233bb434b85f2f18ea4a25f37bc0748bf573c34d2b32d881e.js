
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C1 extends f0 {

    2076;

}
FuzzerInjectionPoint(7);
const v2 = new C1();
FuzzerInjectionPoint(8);
const v3 = { __proto__: v2 };
FuzzerInjectionPoint(9);
v3[2076] = v3;