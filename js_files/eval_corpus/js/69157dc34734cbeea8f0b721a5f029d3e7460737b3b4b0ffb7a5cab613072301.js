
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = undefined;
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(5);
        const v4 = v2[v3];
FuzzerInjectionPoint(6);
        Math.expm1(Math);
FuzzerInjectionPoint(7);
        class C7 {

        }
FuzzerInjectionPoint(9);
        const v9 = ~(v0--);
FuzzerInjectionPoint(10);
        v9 + v9;
FuzzerInjectionPoint(11);
        [v4];
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    function f12(a13) {
FuzzerInjectionPoint(14);
        return f1;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    f12.constructor;
FuzzerInjectionPoint(17);
    return v0;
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