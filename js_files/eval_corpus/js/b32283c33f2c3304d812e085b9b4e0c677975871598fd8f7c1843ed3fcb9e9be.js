
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2,-1479902657,15,-198143972,13983,65536];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v3 = v0 >>> -663532.7850352083;
FuzzerInjectionPoint(4);
    const v7 = Math.max(v3, -(-v3));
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
    return v7 | v7;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(15);
f1();