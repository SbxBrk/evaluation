
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = ++C0;
FuzzerInjectionPoint(4);
function f3(a4, a5) {
FuzzerInjectionPoint(5);
    const v7 = Math.constructor;
FuzzerInjectionPoint(6);
    const v8 = v7.is(v1, v1);
FuzzerInjectionPoint(7);
    v7.entries(Int16Array).toSpliced(v8);
FuzzerInjectionPoint(8);
    return a4;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v11 = f3();
FuzzerInjectionPoint(11);
class C12 {

    constructor(a14, a15) {
FuzzerInjectionPoint(13);
        this.e();
FuzzerInjectionPoint(14);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(15);
        f3();
FuzzerInjectionPoint(16);
    }

    e = f3;

}
FuzzerInjectionPoint(19);
new C12(v11, Int16Array);