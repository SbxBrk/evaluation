
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
++C0;
FuzzerInjectionPoint(4);
let v2 = 2030;
FuzzerInjectionPoint(5);
v2--;
FuzzerInjectionPoint(6);
function f5(a6, a7) {
FuzzerInjectionPoint(7);
    const v9 = Math.constructor;
FuzzerInjectionPoint(8);
    const v10 = v9.is(v2, C0);
FuzzerInjectionPoint(9);
    v9.entries(Int16Array).toSpliced(v10);
FuzzerInjectionPoint(10);
    return v9;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f5();
FuzzerInjectionPoint(13);
class C14 {

    constructor(a16, a17) {
FuzzerInjectionPoint(15);
        this.e();
FuzzerInjectionPoint(16);
        %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(17);
        f5();
FuzzerInjectionPoint(18);
    }

    e = f5;

}
FuzzerInjectionPoint(21);
new C14();