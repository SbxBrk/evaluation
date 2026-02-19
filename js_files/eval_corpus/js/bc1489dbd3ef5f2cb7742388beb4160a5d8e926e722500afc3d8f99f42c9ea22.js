
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int16Array(Int16Array, Int16Array, Int16Array);
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v5 = new Uint16Array(204);
FuzzerInjectionPoint(4);
    let v6 = [-5.0,-1000000000.0,-5.0,-4.94464798038672e+307,33.87806942460543,-0.0,1000.0,-1000000000.0,-194.7794671137351];
FuzzerInjectionPoint(5);
    function f7() {
FuzzerInjectionPoint(6);
        let v8 = /a\S/dvy;
FuzzerInjectionPoint(7);
        ({"length":v8,...v6} = v1);
FuzzerInjectionPoint(8);
        v5[v8] = v8;
FuzzerInjectionPoint(9);
        return v8;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f7();
FuzzerInjectionPoint(12);
    f7();
FuzzerInjectionPoint(13);
    return Int16Array;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);
f2();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(18);
f2();
FuzzerInjectionPoint(19);