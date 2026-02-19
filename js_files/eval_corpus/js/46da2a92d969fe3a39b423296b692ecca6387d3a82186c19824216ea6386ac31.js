
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array(204);
FuzzerInjectionPoint(2);
let v3 = [-5.0,-1000000000.0,-5.0,-4.94464798038672e+307,33.87806942460543,-0.0,1000.0,-1000000000.0,-194.7794671137351];
FuzzerInjectionPoint(3);
const v5 = new Int16Array();
FuzzerInjectionPoint(4);
function f6() {
FuzzerInjectionPoint(5);
    let v7 = /a\S/dvy;
FuzzerInjectionPoint(6);
    ({"length":v7,...v3} = v5);
FuzzerInjectionPoint(7);
    let v8 = undefined;
FuzzerInjectionPoint(8);
    function f9() {
FuzzerInjectionPoint(9);
        return v8--;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    v2[v7] = v7;
FuzzerInjectionPoint(12);
    return v8;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f6();
FuzzerInjectionPoint(15);
f6();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(17);
f6();
FuzzerInjectionPoint(18);