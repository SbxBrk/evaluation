
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    class C2 {

        constructor(a4, a5) {
FuzzerInjectionPoint(4);
            class C6 {

            }
FuzzerInjectionPoint(6);
            function f7(a8) {
FuzzerInjectionPoint(7);
                return a8;
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
            C6.toString = f7;
FuzzerInjectionPoint(10);
        }

    }
FuzzerInjectionPoint(12);
    new C2(f0, f0);
FuzzerInjectionPoint(13);
    function f10(a11, a12) {
FuzzerInjectionPoint(14);
        a11.name;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    const v15 = new Promise(f10);
FuzzerInjectionPoint(17);
    const v16 = v15?.constructor;
FuzzerInjectionPoint(18);
    try { v16.withResolvers(f0, f0, Promise, f0); } catch (e) {}
FuzzerInjectionPoint(19);
    return v16.resolve();
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const v19 = f0();
FuzzerInjectionPoint(22);
f0(v19);
FuzzerInjectionPoint(23);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(24);
f0(v19);