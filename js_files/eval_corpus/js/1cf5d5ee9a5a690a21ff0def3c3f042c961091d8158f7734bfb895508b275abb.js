
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /a(?!bbb|bb)c*/vgiy;
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(4);
        const v6 = ({}).constructor;
FuzzerInjectionPoint(5);
        try { v6.preventExtensions(v0); } catch (e) {}
FuzzerInjectionPoint(6);
        v6.setPrototypeOf(Int16Array, v6);
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return a3;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f2(f2);
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(13);
f2(Int16Array);
FuzzerInjectionPoint(14);