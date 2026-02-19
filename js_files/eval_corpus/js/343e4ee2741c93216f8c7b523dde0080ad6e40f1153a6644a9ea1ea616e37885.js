
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3) {
FuzzerInjectionPoint(4);
    try { a2.isPrototypeOf(a2); } catch (e) {}
FuzzerInjectionPoint(5);
    function f5() {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v7 = new Map();
FuzzerInjectionPoint(8);
    const v8 = /0s4L/usy;
FuzzerInjectionPoint(9);
    const v9 = [0.2852872233913738,0.0,0.6082738598103906,-516896.39061594807,-1000000000.0,1.905922599748635,2.220446049250313e-16,-57.64243055992631,0.6277016736591534,-1.0];
FuzzerInjectionPoint(10);
    function f10(a11, a12) {
FuzzerInjectionPoint(11);
        v9.length;
FuzzerInjectionPoint(12);
        return f10;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    const v14 = v7 && v8;
FuzzerInjectionPoint(15);
    Math.LN2 = Math;
FuzzerInjectionPoint(16);
    Math.log2(v14);
FuzzerInjectionPoint(17);
    [f5];
FuzzerInjectionPoint(18);
    return a2;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f1(C0);
FuzzerInjectionPoint(21);
class C19 {

    constructor(a21, a22) {
FuzzerInjectionPoint(23);
        this.e(a21);
FuzzerInjectionPoint(24);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(25);
    }

    e = f1;

}
FuzzerInjectionPoint(28);
new C19(C0);
FuzzerInjectionPoint(29);
new C19();