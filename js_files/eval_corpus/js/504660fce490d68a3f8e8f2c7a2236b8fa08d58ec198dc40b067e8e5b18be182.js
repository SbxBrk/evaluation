
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    function f3() {
FuzzerInjectionPoint(3);
        536870912 > -1422665183n;
FuzzerInjectionPoint(4);
        function f7(a8, a9, a10) {
FuzzerInjectionPoint(5);
            const v12 = new Array();
FuzzerInjectionPoint(6);
            v12[103] = 2147483649;
FuzzerInjectionPoint(7);
            v12.forEach(a10);
FuzzerInjectionPoint(8);
            return f7;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        return f7(f7, f7, f7);
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    let v15;
FuzzerInjectionPoint(13);
    try { v15 = f3(); } catch (e) {}
FuzzerInjectionPoint(14);
    return v15;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
f1(2147483649);
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(19);
f1(f1);
FuzzerInjectionPoint(20);