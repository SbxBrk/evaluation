
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function F4() {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v6 = new F4();
FuzzerInjectionPoint(6);
    858618971 & (typeof v6 === "object");
FuzzerInjectionPoint(7);
    for (let v12 = 0; v12 < 5; v12++) {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v13 = f0();
FuzzerInjectionPoint(12);
const v14 = f0();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
f0(f0, v13, v14);
FuzzerInjectionPoint(15);