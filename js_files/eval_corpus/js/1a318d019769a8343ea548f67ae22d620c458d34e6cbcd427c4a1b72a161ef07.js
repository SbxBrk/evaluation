
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = a3 ?? a3;
FuzzerInjectionPoint(3);
    const v6 = Symbol.name;
FuzzerInjectionPoint(4);
    v6.endsWith(a2);
FuzzerInjectionPoint(5);
    const v8 = v6[2];
FuzzerInjectionPoint(6);
    v8[0] = v8;
FuzzerInjectionPoint(7);
    const v10 = ([-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0]).flat(v8);
FuzzerInjectionPoint(8);
    try { v10.findLast(); } catch (e) {}
FuzzerInjectionPoint(9);
    v10[3] = v10;
FuzzerInjectionPoint(10);
    function f12(a13, a14, a15, a16) {
FuzzerInjectionPoint(11);
        const v17 = { __proto__: v4 };
FuzzerInjectionPoint(12);
        return a3;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    f12();
FuzzerInjectionPoint(15);
    return f0;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v19 = f0();
FuzzerInjectionPoint(18);
const v20 = f0(v19, v19, v19);
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(20);
f0(v20, v19, f0);
FuzzerInjectionPoint(21);