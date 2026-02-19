
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v2 = ++C1;
FuzzerInjectionPoint(4);
function f4(a5, a6) {
FuzzerInjectionPoint(5);
    const v8 = Math.constructor;
FuzzerInjectionPoint(6);
    const v9 = v8.is(v2, 10);
FuzzerInjectionPoint(7);
    v8.entries(Int16Array).toSpliced(v9);
FuzzerInjectionPoint(8);
    return f4;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f4(Int16Array, Int16Array);
FuzzerInjectionPoint(11);
class C13 {

    constructor(a15, a16) {
FuzzerInjectionPoint(13);
        const v17 = this.e(Int16Array, a16, this, C13, a15);
FuzzerInjectionPoint(14);
        %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(15);
        f4(this, v17);
FuzzerInjectionPoint(16);
    }

    e = f4;

}
FuzzerInjectionPoint(19);
new C13();