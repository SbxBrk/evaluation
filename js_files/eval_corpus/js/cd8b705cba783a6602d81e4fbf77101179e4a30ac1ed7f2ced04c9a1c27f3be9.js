
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-57860,10];
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    v0[("hDz").substring(a6)];
FuzzerInjectionPoint(4);
    Math.atanh();
FuzzerInjectionPoint(5);
    class C12 {

        static [512] = 16;

    }
FuzzerInjectionPoint(8);
    return v0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v13 = f3(v0, 512, "hDz");
FuzzerInjectionPoint(11);
const v14 = f3();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(13);
f3(v13, v13, v14);