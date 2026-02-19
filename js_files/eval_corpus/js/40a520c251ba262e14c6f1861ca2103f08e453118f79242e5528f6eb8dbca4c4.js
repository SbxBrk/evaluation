
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-0.0,38.580376505751474,5.810955840152029e+307,7.037637547930785,-1000000000.0,-949.7620827474316,0.9409101598342143,Infinity,1000000000.0];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    function f2() {
FuzzerInjectionPoint(4);
        return f2;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f2.constructor;
FuzzerInjectionPoint(7);
    try {
FuzzerInjectionPoint(8);
        ({ __proto__: v0 }).constructor;
FuzzerInjectionPoint(9);
        Reflect.apply();
FuzzerInjectionPoint(10);
    } catch(e8) {
FuzzerInjectionPoint(11);
        BigInt64Array.constructor();
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    for (let i13 = 0, i14 = 10; i14; i14--) {
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return f2;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(20);
f1();
FuzzerInjectionPoint(21);