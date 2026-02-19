
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = a2 % a2;
FuzzerInjectionPoint(3);
    const v6 = a2 >>> a2;
FuzzerInjectionPoint(4);
    try { v6(); } catch (e) {}
FuzzerInjectionPoint(5);
    class C8 {

    }
FuzzerInjectionPoint(7);
    function f10(a11, a12, a13) {
FuzzerInjectionPoint(8);
        const v14 = {};
FuzzerInjectionPoint(9);
        `bigint${v14.constructor}-2${v14}x4Mx${4294967296}Osvx`;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f10();
FuzzerInjectionPoint(12);
    f10();
FuzzerInjectionPoint(13);
    try { Uint8Array(v5); } catch (e) {}
FuzzerInjectionPoint(14);
    for (let v21 = 0; v21 < 5; v21++) {
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(20);
f1();