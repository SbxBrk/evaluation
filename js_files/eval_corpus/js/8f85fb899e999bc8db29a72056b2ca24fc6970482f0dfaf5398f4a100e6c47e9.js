
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    let v2 = -163530867;
FuzzerInjectionPoint(3);
    v2--;
FuzzerInjectionPoint(4);
    function f4(a5) {
FuzzerInjectionPoint(5);
        return v2;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    function f6(a7, a8, a9) {
FuzzerInjectionPoint(8);
        v2 ?? a9;
FuzzerInjectionPoint(9);
        const v12 = f4 * 23588;
FuzzerInjectionPoint(10);
        return v12 ** v12;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    const v14 = f6(f1, Float32Array, f6);
FuzzerInjectionPoint(13);
    f6();
FuzzerInjectionPoint(14);
    class C16 {

        static [Float32Array] = f1;

    }
FuzzerInjectionPoint(17);
    return v14;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f1();
FuzzerInjectionPoint(20);
f1();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(22);
f1();