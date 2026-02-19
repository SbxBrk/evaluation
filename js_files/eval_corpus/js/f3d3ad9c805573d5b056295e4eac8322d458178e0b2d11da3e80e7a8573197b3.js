
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = new Uint8ClampedArray(Uint8ClampedArray, Uint8ClampedArray);
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    let v7 = -4294967297;
FuzzerInjectionPoint(6);
    class C9 {

    }
FuzzerInjectionPoint(8);
    function f10() {
FuzzerInjectionPoint(9);
        v7--;
FuzzerInjectionPoint(10);
        return a4;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    const v13 = 729.4721274606268 | (v7 & a3);
FuzzerInjectionPoint(13);
    v1 = a4;
FuzzerInjectionPoint(14);
    v13 << a3;
FuzzerInjectionPoint(15);
    return v13;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v15 = f2();
FuzzerInjectionPoint(18);
f2();
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(20);
f2(v15, f2, v1);