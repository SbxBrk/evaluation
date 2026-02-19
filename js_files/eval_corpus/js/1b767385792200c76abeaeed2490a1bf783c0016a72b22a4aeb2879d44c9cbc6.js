
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = [53896,2,16,536870887,2146392764,4294967297,-4294967295];
FuzzerInjectionPoint(3);
    function f6() {
FuzzerInjectionPoint(4);
        return f6;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    Object.defineProperty(v5, "constructor", { enumerable: true, get: f6 });
FuzzerInjectionPoint(7);
    const v7 = [-1838,908941924,-61700,268435440,-15,-7920,65536,-4096,-13,37974];
FuzzerInjectionPoint(8);
    v5.concat(...v7, ...v7, ...v5, undefined);
FuzzerInjectionPoint(9);
    return a2;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v9 = f0();
FuzzerInjectionPoint(12);
f0(v9, f0, v9);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
f0(f0, v9, v9);
FuzzerInjectionPoint(15);