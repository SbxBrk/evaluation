
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = [-1.0,1000000.0,889289.1936996041];
FuzzerInjectionPoint(4);
function f2() {
FuzzerInjectionPoint(5);
    const v4 = `4294967295${1024n}1073741824`;
FuzzerInjectionPoint(6);
    for (const v5 of v1) {
FuzzerInjectionPoint(7);
        C0[v4];
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return 1024n;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(14);
f2();