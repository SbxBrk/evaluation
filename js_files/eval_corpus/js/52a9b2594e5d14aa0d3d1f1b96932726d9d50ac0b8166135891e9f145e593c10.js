
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = /abc?/musg;
FuzzerInjectionPoint(3);
    function f5(a6, a7) {
FuzzerInjectionPoint(4);
        Object.defineProperty(a6, "b", { writable: true, configurable: true, value: f5 });
FuzzerInjectionPoint(5);
        return eval(a1);
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v10 = v4.__proto__;
FuzzerInjectionPoint(8);
    let v11;
FuzzerInjectionPoint(9);
    try { v11 = v10.compile(f0, f0); } catch (e) {}
FuzzerInjectionPoint(10);
    f5(v10);
FuzzerInjectionPoint(11);
    return v11;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v13 = f0();
FuzzerInjectionPoint(14);
f0(v13, f0, v13);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);