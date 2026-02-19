
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
function f3(a4, a5) {
FuzzerInjectionPoint(4);
    a4.toString()[2];
FuzzerInjectionPoint(5);
    return a5;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f3(C2);
FuzzerInjectionPoint(8);
class C9 {

    constructor(a11, a12) {
FuzzerInjectionPoint(10);
        this.e(Int8Array);
FuzzerInjectionPoint(11);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(12);
        f3(this);
FuzzerInjectionPoint(13);
    }

    e = f3;

}
FuzzerInjectionPoint(16);
new C9();
FuzzerInjectionPoint(17);
const v17 = Array(122);
FuzzerInjectionPoint(18);
Object.defineProperty(v17, 82, { writable: true, enumerable: true, value: v17 });
FuzzerInjectionPoint(19);
v17.pop();