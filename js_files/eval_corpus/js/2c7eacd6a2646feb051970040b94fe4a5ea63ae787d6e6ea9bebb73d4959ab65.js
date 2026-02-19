
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 5;
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v2 = { f: v0 };
FuzzerInjectionPoint(4);
    class C4 {

    }
FuzzerInjectionPoint(6);
    let v5 = undefined >>> undefined;
FuzzerInjectionPoint(7);
    v5++;
FuzzerInjectionPoint(8);
    const v8 = Math.log10();
FuzzerInjectionPoint(9);
    const v9 = [];
FuzzerInjectionPoint(10);
    function f10(a11, a12) {
FuzzerInjectionPoint(11);
        return v8;
FuzzerInjectionPoint(12);
        const v13 = { h: v9 };
FuzzerInjectionPoint(13);
        return C4;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    v0 = v5;
FuzzerInjectionPoint(16);
    return Math;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);
f1();
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(21);
f1();