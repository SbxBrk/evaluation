
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    a3[2147483647] = Array;
FuzzerInjectionPoint(5);
    const v6 = [1815640915,-1024,-16,268435439,129,0,1763139665,-940820939,-128,5];
FuzzerInjectionPoint(6);
    try {
FuzzerInjectionPoint(7);
        const v9 = [];
FuzzerInjectionPoint(8);
        let v10 = v6.toReversed;
FuzzerInjectionPoint(9);
        v10.toString = f2;
FuzzerInjectionPoint(10);
        Reflect.apply(v10, Math, v9);
FuzzerInjectionPoint(11);
        v10 |= -3115n;
FuzzerInjectionPoint(12);
    } catch(e12) {
FuzzerInjectionPoint(13);
    } finally {
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return f2;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
class C13 {

    constructor(a15, a16) {
FuzzerInjectionPoint(19);
        const t18 = this.e;
FuzzerInjectionPoint(20);
        t18(C1);
FuzzerInjectionPoint(21);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(22);
    }

    e = f2;

}
FuzzerInjectionPoint(25);
const v19 = new C13(Array, Array);
FuzzerInjectionPoint(26);
new C13(v19, C1);