
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = -4294967295;
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    a3 - a3;
FuzzerInjectionPoint(4);
    const v5 = ++v1;
FuzzerInjectionPoint(5);
    v1 && v1;
FuzzerInjectionPoint(6);
    function f7(a8) {
FuzzerInjectionPoint(7);
        return a8;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    class C9 extends f7 {

        static g = v5;

    }
FuzzerInjectionPoint(12);
    return f2;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const t13 = f2();
FuzzerInjectionPoint(15);
t13(Uint8Array);
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(17);
f2();