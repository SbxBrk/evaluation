
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C5 {

    3418288198 = 536870889;

}
FuzzerInjectionPoint(4);
const v6 = new C5();
FuzzerInjectionPoint(5);
function f7(a8, a9, a10, a11) {
FuzzerInjectionPoint(6);
    return { ...a11, [a9]: 536870889 };
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f7(536870889, 3, 1073741824, f7(1000, 1073741824, -4096, v6));