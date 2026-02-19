
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1542698282;
FuzzerInjectionPoint(2);
const v1 = +v0;
FuzzerInjectionPoint(3);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
    v0 &= ("h").charCodeAt();
FuzzerInjectionPoint(5);
    let v8 = ~v1;
FuzzerInjectionPoint(6);
    const v9 = v8--;
FuzzerInjectionPoint(7);
    const v11 = Math.min(v0, v8);
FuzzerInjectionPoint(8);
    function f12() {
FuzzerInjectionPoint(9);
        return v9;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f12.caller = f12;
FuzzerInjectionPoint(12);
    return v11 >>> v11;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v14 = f2();
FuzzerInjectionPoint(15);
const v15 = f2();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(17);
f2(v14, v1, v15);
FuzzerInjectionPoint(18);