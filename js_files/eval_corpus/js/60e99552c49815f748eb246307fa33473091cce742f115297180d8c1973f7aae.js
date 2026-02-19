
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
const v3 = /abc|def|ghi(?:a+)?/mudsgiy;
FuzzerInjectionPoint(4);
const v4 = /n9ab|c/siy;
FuzzerInjectionPoint(5);
function f5() {
FuzzerInjectionPoint(6);
    const v8 = Array(1820);
FuzzerInjectionPoint(7);
    for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(8);
        function f10(a11, a12, a13, a14) {
FuzzerInjectionPoint(9);
            return { ...Array, 4294967296: v9 };
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        const v16 = f10(65535n, C2, v3, C2);
FuzzerInjectionPoint(12);
        f10(-58893n, v16, v16, C2);
FuzzerInjectionPoint(13);
        f10(65535n, v8, v4, C2);
FuzzerInjectionPoint(14);
        let v19 = 9;
FuzzerInjectionPoint(15);
        v19 <<= 1820;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    return v4;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f5();
FuzzerInjectionPoint(20);
f5();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(22);
f5();