
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1.392745069758693e+308,-856.8267485272028,-1e-15,-5.0,1000000.0,-1000000.0,-1000000.0,Infinity,399.47045524582063,-1000000.0];
FuzzerInjectionPoint(2);
const v3 = new WeakSet();
FuzzerInjectionPoint(3);
function f5(a6, a7) {
FuzzerInjectionPoint(4);
    const v9 = Symbol.toPrimitive;
FuzzerInjectionPoint(5);
    a6[v9] = Date;
FuzzerInjectionPoint(6);
    function f10() {
FuzzerInjectionPoint(7);
        for (const v11 of v0) {
FuzzerInjectionPoint(8);
            const t7 = {};
FuzzerInjectionPoint(9);
            t7.g = f10;
FuzzerInjectionPoint(10);
            const t9 = {};
FuzzerInjectionPoint(11);
            t9.d = v3;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        return f10;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    f10();
FuzzerInjectionPoint(16);
    v9.description;
FuzzerInjectionPoint(17);
    return a6;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f5(true);
FuzzerInjectionPoint(20);
class C17 {

    constructor(a19, a20) {
FuzzerInjectionPoint(22);
        f5(this);
FuzzerInjectionPoint(23);
        %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(24);
        f5(this);
FuzzerInjectionPoint(25);
    }

}
FuzzerInjectionPoint(27);
new C17(f5, C17);