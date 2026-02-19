
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    let v5 = -4294967297;
FuzzerInjectionPoint(3);
    class C7 {

    }
FuzzerInjectionPoint(5);
    function f8() {
FuzzerInjectionPoint(6);
        return v5--;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v10 = v5 & a2;
FuzzerInjectionPoint(9);
    const v12 = new SharedArrayBuffer(a2, SharedArrayBuffer);
FuzzerInjectionPoint(10);
    const v14 = (4.0 / v10) << a2;
FuzzerInjectionPoint(11);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(12);
        function f15() {
FuzzerInjectionPoint(13);
            return 13;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    const t15 = 13;
FuzzerInjectionPoint(17);
    t15.b = v14;
FuzzerInjectionPoint(18);
    return v12;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f1();
FuzzerInjectionPoint(21);
f1();
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(23);
f1();