
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = [0.2577902317551829,1000000000000.0,-0.0];
FuzzerInjectionPoint(3);
    function F5(a7, a8, a9) {
FuzzerInjectionPoint(4);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
        const v10 = a7.toString();
FuzzerInjectionPoint(6);
        v10.startsWith(v10);
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v12 = new F5(v4);
FuzzerInjectionPoint(9);
    const t8 = v12.constructor;
FuzzerInjectionPoint(10);
    new t8(F5);
FuzzerInjectionPoint(11);
    return v12;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v15 = f0();
FuzzerInjectionPoint(14);
const v16 = f0(f0, v15, f0);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
f0(f0, v16, v15);
FuzzerInjectionPoint(17);