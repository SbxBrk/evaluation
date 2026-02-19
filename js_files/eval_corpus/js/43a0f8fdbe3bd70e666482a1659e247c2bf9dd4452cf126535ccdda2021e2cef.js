
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    [536870889] = 536870889;

}
FuzzerInjectionPoint(4);
const v2 = new C1();
FuzzerInjectionPoint(5);
function f3(a4, a5) {
FuzzerInjectionPoint(6);
    const v6 = { ...a4, [C1]: a4, 268435441: a4 };

    return a5;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f3(v2);
FuzzerInjectionPoint(10);
f3(C1);