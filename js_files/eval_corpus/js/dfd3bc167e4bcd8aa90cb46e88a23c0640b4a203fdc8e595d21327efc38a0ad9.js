
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = -9n;
FuzzerInjectionPoint(2);
const v2 = v1++;
FuzzerInjectionPoint(3);
class C3 {

}
FuzzerInjectionPoint(5);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(6);
    const v9 = a8 ?? a8;
FuzzerInjectionPoint(7);
    const v11 = Symbol.name;
FuzzerInjectionPoint(8);
    const v12 = v11.valueOf(v9, v2, WeakMap, f5, v2);
FuzzerInjectionPoint(9);
    v12[2];
FuzzerInjectionPoint(10);
    const v15 = ([-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0]).flat(v11);
FuzzerInjectionPoint(11);
    v15[3] = v15;
FuzzerInjectionPoint(12);
    function f16(a17, a18, a19, a20) {
FuzzerInjectionPoint(13);
        a20 + a20;
FuzzerInjectionPoint(14);
        const v22 = { f: v11, __proto__: v9 };
FuzzerInjectionPoint(15);
        return WeakMap;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    f16();
FuzzerInjectionPoint(18);
    return f16(C3, f16(v12, WeakMap, v1, v15), a7, 1000000.0);
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f5();
FuzzerInjectionPoint(21);
f5();
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(23);
f5();