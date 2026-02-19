
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    let v6 = 1024;
FuzzerInjectionPoint(3);
    v6--;
FuzzerInjectionPoint(4);
    Uint16Array.length;
FuzzerInjectionPoint(5);
    function f10(a11) {
FuzzerInjectionPoint(6);
        return v6;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v13 = Uint8ClampedArray !== f10();
FuzzerInjectionPoint(9);
    class C15 {

        static [512] = 16;

    }
FuzzerInjectionPoint(12);
    return { a: v13 };
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v17 = f2();
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(17);
f2(v17, f2, v17);