
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-15960,1000,-12,-4,220668499,536870887,-128,-7];
FuzzerInjectionPoint(2);
const v1 = [-9,18160,59646,-5,8,1887923136];
FuzzerInjectionPoint(3);
function f2(a3) {
FuzzerInjectionPoint(4);
    return a3[v0];
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
try { v1.reduce(f2); } catch (e) {}
FuzzerInjectionPoint(7);