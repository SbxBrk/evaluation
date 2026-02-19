
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int32Array();
FuzzerInjectionPoint(2);
v3[Symbol.hasInstance] = 23050n;
FuzzerInjectionPoint(3);
function f5(a6) {
FuzzerInjectionPoint(4);
    class C7 {

        static n(a9, a10) {
FuzzerInjectionPoint(6);
            C7 instanceof a9;
FuzzerInjectionPoint(7);
        }

    }
FuzzerInjectionPoint(9);
    let v12;
FuzzerInjectionPoint(10);
    try { v12 = C7.n(v3); } catch (e) {}
FuzzerInjectionPoint(11);
    return v12;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f5(f5);
FuzzerInjectionPoint(14);
f5();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(16);
f5(v3);