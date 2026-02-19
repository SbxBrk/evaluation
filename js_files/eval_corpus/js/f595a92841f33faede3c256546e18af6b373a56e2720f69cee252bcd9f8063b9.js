
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [1000000000.0,2.0,5.0,0.9957937177595095,5.0264278023749185];
FuzzerInjectionPoint(2);
let v2 = -1;
FuzzerInjectionPoint(3);
class C3 {

}
FuzzerInjectionPoint(5);
C3.__proto__ = v1;
FuzzerInjectionPoint(6);
for (const v4 in C3) {
FuzzerInjectionPoint(7);
    function f5(a6, a7) {
FuzzerInjectionPoint(8);
        let v8 = new.target;
FuzzerInjectionPoint(9);
        [v2,v8] = "trim";
FuzzerInjectionPoint(10);
        return a7;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(13);
    f5(v2, f5);
FuzzerInjectionPoint(14);
}