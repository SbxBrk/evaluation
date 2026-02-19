
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1542698282;
FuzzerInjectionPoint(2);
const v1 = v0--;
FuzzerInjectionPoint(3);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
    let v6 = ~v1;
FuzzerInjectionPoint(5);
    v6--;
FuzzerInjectionPoint(6);
    const v9 = Math.min(v0, v6);
FuzzerInjectionPoint(7);
    function f10() {
FuzzerInjectionPoint(8);
        return f10;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f10.caller = f10;
FuzzerInjectionPoint(11);
    v9 >>> v9;
FuzzerInjectionPoint(12);
    return a5;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f2(v0, v0, f2);
FuzzerInjectionPoint(15);
f2(v1, v0, v0);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(17);
f2();
FuzzerInjectionPoint(18);