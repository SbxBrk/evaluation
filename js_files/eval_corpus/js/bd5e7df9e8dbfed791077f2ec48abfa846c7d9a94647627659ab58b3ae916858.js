
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    let v3 = [-5.0,-1000000000.0,-5.0,-4.94464798038672e+307,33.87806942460543,-0.0,1000.0,-1000000000.0,-194.7794671137351];
FuzzerInjectionPoint(3);
    const v4 = new Int16Array(a2, a2, a2);
FuzzerInjectionPoint(4);
    function f5() {
FuzzerInjectionPoint(5);
        let v6 = /a\S/dvy;
FuzzerInjectionPoint(6);
        ({"length":v6,...v3} = v4);
FuzzerInjectionPoint(7);
        v6 ** v6;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    %OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(10);
    f5();
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f1(f1(f1));
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);