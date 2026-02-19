
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int16Array(4294967295, 4294967295, 4294967295);
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    async function* f7(a8, a9) {
FuzzerInjectionPoint(4);
        a8.d -= 4294967295;
FuzzerInjectionPoint(5);
        const v10 = %WasmStruct();
FuzzerInjectionPoint(6);
        await a5;
FuzzerInjectionPoint(7);
        yield v2;
FuzzerInjectionPoint(8);
        return v10;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f7(a5, v2);
FuzzerInjectionPoint(11);
    return f3;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f3(f3, f3(Int16Array, f3, f3), f3));
FuzzerInjectionPoint(14);
f3();
FuzzerInjectionPoint(15);