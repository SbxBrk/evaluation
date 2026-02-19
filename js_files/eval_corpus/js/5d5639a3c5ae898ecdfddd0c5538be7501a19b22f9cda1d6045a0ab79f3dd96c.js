
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v5 = new WeakSet();
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
        f0(v5);
FuzzerInjectionPoint(5);
    } catch(e7) {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f9(a10, a11, a12) {
FuzzerInjectionPoint(9);
    f9[2];
FuzzerInjectionPoint(10);
    const v15 = [-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0];
FuzzerInjectionPoint(11);
    v15[Symbol.toPrimitive] = f0;
FuzzerInjectionPoint(12);
    v15 + v15;
FuzzerInjectionPoint(13);
    return Symbol;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f9(f0, WeakMap, f9);
FuzzerInjectionPoint(16);