
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Uint8Array.bind(-4096n);
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    function F7(a9, a10, a11) {
FuzzerInjectionPoint(4);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
        this.c = v2;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v12 = new F7();
FuzzerInjectionPoint(8);
    let v13;
FuzzerInjectionPoint(9);
    try { v13 = v12.c(); } catch (e) {}
FuzzerInjectionPoint(10);
    return v13;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v14 = f3();
FuzzerInjectionPoint(13);
f3(v2, v2, v2);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(15);
f3(v14, v14, -4096n);
FuzzerInjectionPoint(16);