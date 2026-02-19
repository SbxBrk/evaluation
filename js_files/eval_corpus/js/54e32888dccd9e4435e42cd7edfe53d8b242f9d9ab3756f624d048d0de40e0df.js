
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 2030;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
function f3(a4, a5) {
FuzzerInjectionPoint(4);
    const v7 = Math.constructor;
FuzzerInjectionPoint(5);
    const v8 = v7.is(v0, v0);
FuzzerInjectionPoint(6);
    return v7.entries(Int16Array).toSpliced(v8);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v11 = f3(Int16Array, v0);
FuzzerInjectionPoint(9);
class C12 {

    constructor(a14, a15) {
FuzzerInjectionPoint(11);
        const v16 = this.e(this, this, f3, this);
FuzzerInjectionPoint(12);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(13);
        f3(v11, v16);
FuzzerInjectionPoint(14);
    }

    e = f3;

}
FuzzerInjectionPoint(17);
new C12();