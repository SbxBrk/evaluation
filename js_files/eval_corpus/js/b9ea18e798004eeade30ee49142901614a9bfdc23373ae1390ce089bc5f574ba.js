
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v4 = Array();
FuzzerInjectionPoint(3);
    v4[103] = -1n;
FuzzerInjectionPoint(4);
    const v5 = [-3.514511838138425e+307,-1.7976931348623157e+308,-1.4515033196894892e+308];
FuzzerInjectionPoint(5);
    function f6(a7, a8, a9) {
FuzzerInjectionPoint(6);
        return { b: v5 };
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    let v11 = 5;
FuzzerInjectionPoint(9);
    function f12() {
FuzzerInjectionPoint(10);
        v11 = -163530867;
FuzzerInjectionPoint(11);
        return -163530867;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    try { v4.forEach(undefined); } catch (e) {}
FuzzerInjectionPoint(14);
    return v5;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(19);
f1();
FuzzerInjectionPoint(20);