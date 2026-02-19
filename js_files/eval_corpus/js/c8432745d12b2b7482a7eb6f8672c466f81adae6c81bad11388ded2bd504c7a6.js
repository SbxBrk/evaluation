
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1542698282;
FuzzerInjectionPoint(2);
const v1 = v0--;
FuzzerInjectionPoint(3);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
    v0 &= ("h").normalize();
FuzzerInjectionPoint(5);
    let v8 = ~v1;
FuzzerInjectionPoint(6);
    v8--;
FuzzerInjectionPoint(7);
    const v11 = Math.min(v0, v8);
FuzzerInjectionPoint(8);
    ("h").charAt(v0);
FuzzerInjectionPoint(9);
    function f13() {
FuzzerInjectionPoint(10);
        return f13;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f13.caller = f13;
FuzzerInjectionPoint(13);
    v11 >>> v11;
FuzzerInjectionPoint(14);
    return v1;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f2(f2, f2, f2(v0, v1, f2));
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(18);
f2(v0, f2, v1);
FuzzerInjectionPoint(19);