
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f4() {
FuzzerInjectionPoint(2);
    const v5 = [536870912,4];
FuzzerInjectionPoint(3);
    v5[7] = 0.876497329080581;
FuzzerInjectionPoint(4);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v7 = v5[7];
FuzzerInjectionPoint(7);
    v7 ** v7;
FuzzerInjectionPoint(8);
    class C9 {

    }
FuzzerInjectionPoint(10);
    function f10() {
FuzzerInjectionPoint(11);
        for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        const v12 = {};
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return f4;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f4();
FuzzerInjectionPoint(18);
const v14 = f4();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(20);
v14();