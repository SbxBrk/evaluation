
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = /p(?:ab)ihab\b\d\bcd/dvgi;
FuzzerInjectionPoint(2);
const v3 = 64175 >> 29062.69257959607;
FuzzerInjectionPoint(3);
const v4 = ++v1;
FuzzerInjectionPoint(4);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(5);
    function f10(a11, a12) {
FuzzerInjectionPoint(6);
        const v13 = a11 == v1;
FuzzerInjectionPoint(7);
        class C14 {

        }
FuzzerInjectionPoint(9);
        return v13;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f10(v3);
FuzzerInjectionPoint(12);
    Math.toString = f10;
FuzzerInjectionPoint(13);
    ~Math;
FuzzerInjectionPoint(14);
    return f10;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f5(f5(), v1, f5);
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(18);
f5(v4, v3, v3);