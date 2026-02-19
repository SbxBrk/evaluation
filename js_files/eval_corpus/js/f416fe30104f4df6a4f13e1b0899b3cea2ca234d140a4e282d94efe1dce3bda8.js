
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    const v9 = {

        [a3](a7, a8) {
FuzzerInjectionPoint(4);
        },

    };
FuzzerInjectionPoint(6);
    const v10 = v9.constructor;
FuzzerInjectionPoint(7);
    v10.hasOwn(1073741824);
FuzzerInjectionPoint(8);
    let v12;
FuzzerInjectionPoint(9);
    try { v12 = v10(a5); } catch (e) {}
FuzzerInjectionPoint(10);
    (-1024)[0];
FuzzerInjectionPoint(11);
    const v14 = %WasmStruct();
FuzzerInjectionPoint(12);
    v12.h = v12;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v15 = f2();
FuzzerInjectionPoint(15);
f2(1073741824, v15, f2);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(17);
f2(v15, f2);