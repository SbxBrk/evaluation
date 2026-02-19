
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [536870912,4];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(4);
        const t3 = [1000000000.0,-217.5902708249962,0.19420517274011317,4.794367295457093,-1000000000.0,2.220446049250313e-16,-1000000000000.0,0.0,1000000000000.0,3.5469422829094783e+307];
FuzzerInjectionPoint(5);
        const v5 = delete t3[257];
FuzzerInjectionPoint(6);
        (13n).constructor.asUintN(9, v5);
FuzzerInjectionPoint(7);
        try { BigUint64Array(v2, v2, v0); } catch (e) {}
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    class C11 {

    }
FuzzerInjectionPoint(11);
    function f12(a13, a14) {
FuzzerInjectionPoint(12);
        a14(C11);
FuzzerInjectionPoint(13);
        return C11;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return C11;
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