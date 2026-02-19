
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = new Uint8ClampedArray(Uint8ClampedArray, Uint8ClampedArray, Uint8ClampedArray);
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    let v6 = -4294967297;
FuzzerInjectionPoint(4);
    class C8 {

    }
FuzzerInjectionPoint(6);
    function f9() {
FuzzerInjectionPoint(7);
        v6--;
FuzzerInjectionPoint(8);
        return a3;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v11 = v6 & a3;
FuzzerInjectionPoint(11);
    const v12 = 729.4721274606268 | v11;
FuzzerInjectionPoint(12);
    v1 = a4;
FuzzerInjectionPoint(13);
    v12 << a3;
FuzzerInjectionPoint(14);
    return v11;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f2();
FuzzerInjectionPoint(17);
f2();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(19);
f2();