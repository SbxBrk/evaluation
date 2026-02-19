
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    return { ...a2 };
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f1(f1(2147483648));
FuzzerInjectionPoint(5);
class C6 extends f1 {

}
FuzzerInjectionPoint(7);
new C6();