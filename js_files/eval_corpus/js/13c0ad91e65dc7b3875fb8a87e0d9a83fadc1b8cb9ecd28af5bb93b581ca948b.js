
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3) {
FuzzerInjectionPoint(4);
    const v5 = new Map();
FuzzerInjectionPoint(5);
    const v6 = /0s4L/usy;
FuzzerInjectionPoint(6);
    const v7 = [0.2852872233913738,0.0,0.6082738598103906,-516896.39061594807,-1000000000.0,1.905922599748635,2.220446049250313e-16,-57.64243055992631,0.6277016736591534,-1.0];
FuzzerInjectionPoint(7);
    try { v7(); } catch (e) {}
FuzzerInjectionPoint(8);
    function f9(a10, a11) {
FuzzerInjectionPoint(9);
        return a10;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f9.caller = f9;
FuzzerInjectionPoint(12);
    const v12 = v5 && v6;
FuzzerInjectionPoint(13);
    Math.tan(C0);
FuzzerInjectionPoint(14);
    Math.log2(v12);
FuzzerInjectionPoint(15);
    return v12;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v16 = f1();
FuzzerInjectionPoint(18);
class C17 {

    constructor(a19, a20) {
FuzzerInjectionPoint(20);
        this.e(this, v16, a19, C17, a19);
FuzzerInjectionPoint(21);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(22);
    }

    e = f1;

}
FuzzerInjectionPoint(25);
const v22 = new C17(f1, f1);
FuzzerInjectionPoint(26);
const v23 = new C17(f1, v22);
FuzzerInjectionPoint(27);
v23.e(v16, v23);