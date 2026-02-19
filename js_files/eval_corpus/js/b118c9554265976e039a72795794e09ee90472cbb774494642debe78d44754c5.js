
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5) {
FuzzerInjectionPoint(2);
    const v7 = Math.constructor;
FuzzerInjectionPoint(3);
    const v8 = v7.is(2030, -1000000000000.0);
FuzzerInjectionPoint(4);
    v7.entries(Int16Array).toSpliced(v8);
FuzzerInjectionPoint(5);
    return f3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f3(f3, Int16Array);
FuzzerInjectionPoint(8);
class C12 {

    constructor(a14, a15) {
FuzzerInjectionPoint(10);
        this.e();
FuzzerInjectionPoint(11);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(12);
        f3();
FuzzerInjectionPoint(13);
    }

    e = f3;

}
FuzzerInjectionPoint(16);
new C12(f3, -1000000000000.0);