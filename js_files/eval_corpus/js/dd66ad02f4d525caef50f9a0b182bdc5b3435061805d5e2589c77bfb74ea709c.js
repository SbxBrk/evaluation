
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    class C1 {

    }
FuzzerInjectionPoint(4);
    function f2() {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    Object.defineProperty(C1, "m", { configurable: true, get: f2 });
FuzzerInjectionPoint(7);
    with (/\11/msgiy) {
FuzzerInjectionPoint(8);
        for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(9);
            ("m").codePointAt(v4);
FuzzerInjectionPoint(10);
            try { C1["m"](); } catch (e) {}
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return f2;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(18);
f0();