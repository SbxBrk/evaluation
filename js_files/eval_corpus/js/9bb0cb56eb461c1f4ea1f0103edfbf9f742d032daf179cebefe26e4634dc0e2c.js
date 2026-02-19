
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
0.0 & 0.0;
FuzzerInjectionPoint(2);
const v4 = new Uint16Array(204);
FuzzerInjectionPoint(3);
let v5 = [-5.0,-1000000000.0,-5.0,-4.94464798038672e+307,33.87806942460543,-0.0,1000.0,-1000000000.0,-194.7794671137351];
FuzzerInjectionPoint(4);
const v7 = new Int16Array();
FuzzerInjectionPoint(5);
function f8() {
FuzzerInjectionPoint(6);
    let v9 = /a\S/dvy;
FuzzerInjectionPoint(7);
    ({"length":v9,...v5} = v7);
FuzzerInjectionPoint(8);
    v4[v9] = v9;
FuzzerInjectionPoint(9);
    return 204;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f8();
FuzzerInjectionPoint(12);
f8();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(14);
f8();
FuzzerInjectionPoint(15);