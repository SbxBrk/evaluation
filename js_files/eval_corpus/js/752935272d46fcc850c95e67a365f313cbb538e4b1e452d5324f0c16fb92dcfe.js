
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    Math.acosh([0.2852872233913738,0.0,0.6082738598103906,-516896.39061594807,-1000000000.0,1.905922599748635,2.220446049250313e-16,-57.64243055992631,0.6277016736591534,-1.0]);
FuzzerInjectionPoint(3);
    return a2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f0(f0, f0);
FuzzerInjectionPoint(6);
class C7 {

    constructor(a9, a10) {
FuzzerInjectionPoint(8);
        this.e();
FuzzerInjectionPoint(9);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
    }

    e = f0;

}
FuzzerInjectionPoint(13);
const v12 = new C7(C7, C7);
FuzzerInjectionPoint(14);
const v13 = new C7(v12, v12);
FuzzerInjectionPoint(15);
v13.e();