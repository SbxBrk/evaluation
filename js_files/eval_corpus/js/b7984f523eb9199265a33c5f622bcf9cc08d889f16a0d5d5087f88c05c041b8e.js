
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = [6,-32284,10,28008,64,536870887,-1073741824,-10];
FuzzerInjectionPoint(4);
let v2 = "n";
FuzzerInjectionPoint(5);
const v4 = v2++;
FuzzerInjectionPoint(6);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(7);
    v2 ** 1000000.0;
FuzzerInjectionPoint(8);
    Math.max(C0, -0.0);
FuzzerInjectionPoint(9);
    let [v13,v14,,...v15] = v1;
FuzzerInjectionPoint(10);
    return -0.0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f6(v4, v4, v2);
FuzzerInjectionPoint(13);
f6(v2, 1000000.0, v4);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(15);
f6();