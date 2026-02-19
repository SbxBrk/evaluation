
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -4294967295;
FuzzerInjectionPoint(2);
const v1 = v0++;
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(5);
        v3 >>> v3;
FuzzerInjectionPoint(6);
        ("HJm").startsWith("HJm");
FuzzerInjectionPoint(7);
        try { Math.expm1(v1); } catch (e) {}
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return f2;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const t10 = f2();
FuzzerInjectionPoint(12);
t10();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);