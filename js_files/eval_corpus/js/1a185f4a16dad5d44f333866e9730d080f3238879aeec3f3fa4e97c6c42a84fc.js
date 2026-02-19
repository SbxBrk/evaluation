
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = new Float64Array(a2, a1);
FuzzerInjectionPoint(3);
    v5.subarray();
FuzzerInjectionPoint(4);
    const v7 = {};
FuzzerInjectionPoint(5);
    function f8() {
FuzzerInjectionPoint(6);
        return f8;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    class C9 extends f8 {

    }
FuzzerInjectionPoint(10);
    const v10 = new C9();
FuzzerInjectionPoint(11);
    v10.b = v10;
FuzzerInjectionPoint(12);
    const v11 = [0.47449828759740453];
FuzzerInjectionPoint(13);
    const v12 = /abc?/musg;
FuzzerInjectionPoint(14);
    v12.dotAll = v12;
FuzzerInjectionPoint(15);
    function f13(a14) {
FuzzerInjectionPoint(16);
        return a14;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    f13 != v11;
FuzzerInjectionPoint(19);
    eval();
FuzzerInjectionPoint(20);
    function f18() {
FuzzerInjectionPoint(21);
        return a3;
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    return a3;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f0(f0, f0, f0);
FuzzerInjectionPoint(26);
f0();
FuzzerInjectionPoint(27);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(28);
f0();