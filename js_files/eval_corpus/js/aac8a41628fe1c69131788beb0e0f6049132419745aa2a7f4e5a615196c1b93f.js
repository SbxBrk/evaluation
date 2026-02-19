
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    async function f4(a5, a6, a7, a8) {
FuzzerInjectionPoint(3);
        return a6;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v9 = f4(f0, a2);
FuzzerInjectionPoint(6);
    function f10() {
FuzzerInjectionPoint(7);
        return f10;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    function f11(a12) {
FuzzerInjectionPoint(10);
        return f10;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    Object.defineProperty(v9, "constructor", { enumerable: true, get: f10, set: f11 });
FuzzerInjectionPoint(13);
    v9.catch();
FuzzerInjectionPoint(14);
    return f0;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v14 = f0();
FuzzerInjectionPoint(17);
v14.then = v14;
FuzzerInjectionPoint(18);
f0(f0, v14);
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(20);