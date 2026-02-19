
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = C0.length;
FuzzerInjectionPoint(4);
function f2() {
FuzzerInjectionPoint(5);
    v1.$_;
FuzzerInjectionPoint(6);
    const v4 = `
FuzzerInjectionPoint(7);
        function f5() {
FuzzerInjectionPoint(8);
            return v4;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
    `;
FuzzerInjectionPoint(11);
    return eval(v4);
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(16);
f2();