
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -4294967295;
FuzzerInjectionPoint(2);
function f1(a2) {
FuzzerInjectionPoint(3);
    a2--;
FuzzerInjectionPoint(4);
    let v5 = ++v0;
FuzzerInjectionPoint(5);
    ++v5;
FuzzerInjectionPoint(6);
    Math.atanh();
FuzzerInjectionPoint(7);
    v0 && v0;
FuzzerInjectionPoint(8);
    function f9(a10) {
FuzzerInjectionPoint(9);
        return a10;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    class C11 extends f9 {

    }
FuzzerInjectionPoint(13);
    return f1;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f1(v0);
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(18);
f1();