
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    class C7 extends Date {

        constructor(a9, a10, a11, a12) {
FuzzerInjectionPoint(4);
            Reflect.get(Uint32Array, a12, 3631);
FuzzerInjectionPoint(5);
        }

    }
FuzzerInjectionPoint(7);
    let v15;
FuzzerInjectionPoint(8);
    try { v15 = new C7(a3, f2, Date, f2); } catch (e) {}
FuzzerInjectionPoint(9);
    return v15;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
const v17 = f2();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(14);
f2(v17, v17, Uint32Array);