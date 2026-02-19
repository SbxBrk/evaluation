
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let v5 = ~(a3 >>> a3);
FuzzerInjectionPoint(3);
    return v5++;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v7 = f0();
FuzzerInjectionPoint(6);
const v8 = f0(v7, v7, v7);
FuzzerInjectionPoint(7);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(8);
const v9 = f0(f0, v7, v7);
FuzzerInjectionPoint(9);
function f10(a11, a12, a13) {
FuzzerInjectionPoint(10);
    class C14 {

    }
FuzzerInjectionPoint(12);
    Number.isNaN(Math);
FuzzerInjectionPoint(13);
    const v18 = Math.log10(Math);
FuzzerInjectionPoint(14);
    function f19(a20, a21, a22) {
FuzzerInjectionPoint(15);
        -a22;
FuzzerInjectionPoint(16);
        return f10;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    f19(f19, C14, v18);
FuzzerInjectionPoint(19);
    return v7;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f10(v7, v8, f10(v9, v9, f0));
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(f10);
FuzzerInjectionPoint(23);
f10();