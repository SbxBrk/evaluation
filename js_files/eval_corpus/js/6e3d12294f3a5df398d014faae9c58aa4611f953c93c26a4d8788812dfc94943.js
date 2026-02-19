
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = [-5.0,-1000000000.0,-5.0,-4.94464798038672e+307,33.87806942460543,-0.0,1000.0,-1000000000.0,-194.7794671137351];
FuzzerInjectionPoint(2);
const v2 = new Int16Array();
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    let v4 = /a\S/dvy;
FuzzerInjectionPoint(5);
    ({"length":v4,...v0} = v2);
FuzzerInjectionPoint(6);
    ({ a: -4294967295 }).a;
FuzzerInjectionPoint(7);
    const v8 = { maxByteLength: v4 };
FuzzerInjectionPoint(8);
    v4 ** v4;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f3();
FuzzerInjectionPoint(11);
f3();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(13);
f3();
FuzzerInjectionPoint(14);