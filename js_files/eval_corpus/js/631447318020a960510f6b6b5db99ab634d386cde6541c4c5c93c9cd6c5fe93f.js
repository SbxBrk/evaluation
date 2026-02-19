
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C4 {

}
FuzzerInjectionPoint(3);
const v5 = new C4();
FuzzerInjectionPoint(4);
function f6() {
FuzzerInjectionPoint(5);
    function f7(a8) {
FuzzerInjectionPoint(6);
        return eval("");
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return f7;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
Object.defineProperty(v5, "valueOf", { configurable: true, enumerable: true, get: f6 });
FuzzerInjectionPoint(11);
const v17 = new Uint16Array(140);
FuzzerInjectionPoint(12);
function f18(a19, a20, a21) {
FuzzerInjectionPoint(13);
    const v22 = -256 ?? a19;
FuzzerInjectionPoint(14);
    const v23 = -1801n ?? a19;
FuzzerInjectionPoint(15);
    const v24 = v23 ?? v23;
FuzzerInjectionPoint(16);
    for (const v25 in a20) {
FuzzerInjectionPoint(17);
        a19[-2147483649];
FuzzerInjectionPoint(18);
        v5.valueOf(536870887n, v22, a21, v24);
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    return a19;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f18(f18(v17, v17), 140, f18);
FuzzerInjectionPoint(23);
%OptimizeFunctionOnNextCall(f18);
FuzzerInjectionPoint(24);
f18();